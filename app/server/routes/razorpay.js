import express from "express";
import dotenv from "dotenv";
import paypal from "@paypal/checkout-server-sdk";

import Payment from "../models/Payment.js";

dotenv.config();
const router = express.Router();

// PayPal environment setup
const environment = new paypal.core.SandboxEnvironment(
  process.env.PAYPAL_CLIENT_ID,
  process.env.PAYPAL_CLIENT_SECRET
);
const client = new paypal.core.PayPalHttpClient(environment);

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "PayPal routes are working" });
});

// Create order route
router.post("/create-order", async (req, res) => {
  try {
    const { amount, currency, orderDetails } = req.body;

    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    request.requestBody({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: currency || "USD",
            value: amount.toString(),
          },
          description: orderDetails?.summary || "Payment description",
          custom_id: orderDetails?._id || undefined,
        },
      ],
    });

    const order = await client.execute(request);
    res.json({
  id: order.result.id,         // PayPal order ID
  status: order.result.status, // Usually "CREATED"
});
  } catch (error) {
    console.error("Error creating PayPal order:", error);
    res.status(500).json({
      success: false,
      message: "Error creating order",
      error: error.message,
    });
  }
});

// Capture order route
router.post("/capture-payment", async (req, res) => {
  try {
    const { orderID, orderDetails } = req.body;

    if (!orderID) {
      return res.status(400).json({
        success: false,
        message: "Missing PayPal order ID",
      });
    }

    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});

    const capture = await client.execute(request);
    const paymentStatus = capture.result.status;

    const newPayment = new Payment({
      user: orderDetails._id,
      orderId: orderID,
      paymentId: capture.result.purchase_units[0].payments.captures[0].id,
      amount: capture.result.purchase_units[0].payments.captures[0].amount.value,
      currency: capture.result.purchase_units[0].payments.captures[0].amount.currency_code,
      status: paymentStatus,
      method: "PayPal",
      items: orderDetails.items,
      summary: orderDetails.summary,
      customerDetails: orderDetails.customerDetails,
      attempts: 1,
    });

    await newPayment.save();

    res.json({
      success: true,
      message: "Payment captured and saved successfully",
      paymentId: newPayment._id,
    });
  } catch (error) {
    console.error("Error capturing PayPal payment:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get user bookings
router.get("/bookings/:user", async (req, res) => {
  try {
    const bookings = await Payment.find({
      user: req.params.user,
    }).sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching bookings",
      error: error.message,
    });
  }
});

export default router;
