import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { cart } from "../assets";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PortalContext from "../context/PortalContext";
import { ImageOff, PackageOpen } from "lucide-react";

export default function Cart() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { openLogin } = useContext(PortalContext);

  const {
    cartServices,
    addToCart,
    removeFromCart,
    getCartTax,
    getCartSubTotal,
    getCartTotal,
  } = useContext(CartContext);

  const sortedCartServices = [...cartServices].sort((a, b) =>
    a.category.localeCompare(b.category)
  );

  const navigateToHome = () => navigate("/");

  if (sortedCartServices.length === 0) {
    return (
      <div className="h-[75vh] flex flex-col items-center justify-center py-8">
        <img src={cart} alt="Empty Cart" className="h-14 mb-4" />
        <h1 className="text-3xl font-bold uppercase tracking-wider mb-4">
          Your Cart is Empty
        </h1>
        <p className="text-lg text-gray-600">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <button
          onClick={navigateToHome}
          className="mt-6 px-6 py-3 bg-yellow-300 border border-dashed border-black text-sm font-semibold shadow-inner uppercase tracking-wider rounded-md hover:bg-blue-400 hover:text-white transition-colors duration-300"
        >
          Start Booking Services
        </button>
      </div>
    );
  }

  // Handle PayPal payment
  const handlePaymentWrap = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      openLogin();
      return;
    }
    handlePayment();
  };

  const handlePayment = async () => {
    try {
      const subtotal = getCartSubTotal();
      const tax = getCartTax();
      const total = getCartTotal();

      // Prepare order details
      const orderData = {
        _id: user._id,
        items: sortedCartServices.map((service) => ({
          serviceId: service._id,
          image: service.image,
          title: service.title,
          quantity: service.quantity,
          price: service.OurPrice,
          total: service.OurPrice * service.quantity,
        })),
        summary: { subtotal, tax, total, itemCount: sortedCartServices.length },
        customerDetails: { name: user.first_name, email: user.email, phone: user.phone },
      };

      // Dynamically load PayPal SDK
      const script = document.createElement("script");
      script.src = `https://www.paypal.com/sdk/js?client-id=${import.meta.env.VITE_PAYPAL_CLIENT_ID}&currency=INR`;
      script.async = true;
      script.onload = () => {
        if (window.paypal) {
          window.paypal.Buttons({
            createOrder: async () => {
              const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/paypal/create-order`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  amount: total,
                  currency: "INR",
                  orderDetails: orderData,
                }),
              });
              const data = await res.json();
              return data.id; // MUST return PayPal order ID only
            },
            onApprove: async (data) => {
              try {
                const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/paypal/capture-payment`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ orderID: data.orderID, orderDetails: orderData }),
                });
                const captureData = await res.json();

                if (captureData.success) {
                  // Clear cart on successful payment
                  sortedCartServices.forEach((service) => removeFromCart(service));
                  navigate("/bookings");
                  alert("Payment successful!");
                } else {
                  alert("Payment failed. Please try again.");
                }
              } catch (err) {
                console.error("Payment capture error:", err);
                alert("Payment failed. Please contact support.");
              }
            },
            onError: (err) => {
              console.error("PayPal error:", err);
              alert("Something went wrong with PayPal payment.");
            },
          }).render("#paypal-button-container");
        }
      };
      document.body.appendChild(script);
    } catch (error) {
      console.error("Payment initialization failed:", error);
      alert("Unable to initialize payment. Please try again later.");
    }
  };

  return (
    <div className="h-[79.6vh] flex gap-6 pb-8">
      {/* Left: Cart items */}
      <div className="w-3/4 h-full flex flex-col pr-6 border-r border-black">
        <h1 className="text-4xl font-bold uppercase tracking-wider pb-6 font-[NeuwMachina]">
          Cart
        </h1>
        <div className="w-full grid grid-cols-6 gap-8 text-gray-600 text-sm tracking-wider uppercase py-2 pr-8">
          <h1>Service</h1>
          <h1 className="col-span-3">Description</h1>
          <h1>Price</h1>
          <h1>Quantity</h1>
        </div>
        <hr className="mt-1 mb-6 border-t border-gray-600" />
        <div className="flex-grow overflow-auto">
          {Array.from(new Set(sortedCartServices.map((s) => s.category))).map((category) => (
            <div key={category} className="mr-6">
              <div className="flex items-center pb-4 gap-2">
                <PackageOpen size={17} color="#16a34a " />
                <h1 className="text-green-600 text-sm font-extrabold uppercase tracking-wide">{category}</h1>
              </div>
              {sortedCartServices
                .filter((s) => s.category === category)
                .map((service, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between gap-4">
                      <div className="w-full grid grid-cols-6 gap-8">
                        {service.image ? (
                          <img
                            src={`${import.meta.env.VITE_BACKEND_URL}/${service.image}`}
                            alt={service.title}
                            className="w-36 h-20 object-cover text-xs border border-black bg-gray-100 rounded"
                          />
                        ) : (
                          <div className="w-36 h-20 flex flex-col gap-1 items-center justify-center border border-black bg-gray-100 rounded">
                            <ImageOff size={16} color="#525252" />
                            <h1 className="text-xs text-neutral-600">Image unavailable</h1>
                          </div>
                        )}
                        <p className="h-full flex items-center col-span-3">{service.title}</p>
                        <p className="h-full flex items-center">₹{service.OurPrice}</p>
                        <div className="h-full flex items-center">
                          <div className="w-20 h-7 flex items-center justify-center text-sm border border-black rounded overflow-hidden">
                            <button
                              onClick={() => removeFromCart(service)}
                              className="w-full h-full bg-yellow-300 text-black border-r border-black pt-1 pb-1.5 leading-[1] hover:bg-amber-300 transition-colors duration-300"
                            >
                              -
                            </button>
                            <span className="bg-[#FFFFEE] w-20 h-full leading-[1.625rem] text-center">
                              {cartServices.find((c) => c._id === service._id).quantity}
                            </span>
                            <button
                              onClick={() => addToCart(service)}
                              className="w-full h-full bg-yellow-300 text-black border-l border-black pt-1 pb-1.5 leading-[1] hover:bg-amber-300 transition-colors duration-300"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    {idx < sortedCartServices.length - 1 && <hr className="border-t border-dashed border-black my-4" />}
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>

      {/* Right: Order Summary */}
      <div className="h-full w-1/4 bg-yellow-200 flex flex-col justify-between rounded-md overflow-hidden">
        <h1 className="text-2xl font-bold uppercase tracking-wider p-5 pb-0">Order Summary</h1>
        <div className="h-full flex flex-col justify-between p-5 overflow-auto">
          <div className="pr-4 mb-5 overflow-auto">
            {cartServices.map((service, idx) => (
              <div key={idx}>
                <p className="h-full flex items-center col-span-3 text-neutral-800">{service.title}</p>
                <div className="flex justify-between text-neutral-600 text-sm tracking-wider">
                  <div className="flex items-center">
                    <p>₹{service.OurPrice}</p>
                    <span className="px-2">X</span>
                    <p>{cartServices.find((c) => c._id === service._id).quantity}</p>
                  </div>
                  <div>
                    <p>₹{service.OurPrice * service.quantity}</p>
                  </div>
                </div>
                {idx < cartServices.length - 1 && <hr className="border-t border-dashed border-black my-3" />}
              </div>
            ))}
          </div>
          <div>
            <div className="py-2 border-y border-black">
              <div className="flex items-center justify-between">
                <h1 className="text-sm font-bold uppercase tracking-wider">Subtotal</h1>
                <p>₹{getCartSubTotal()}</p>
              </div>
              <div className="flex items-center justify-between">
                <h1 className="text-sm font-bold uppercase tracking-wider">Tax</h1>
                <p>₹{getCartTax()}</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3">
              <h1 className="text-sm font-bold uppercase tracking-wider">Total</h1>
              <p>₹{getCartTotal()}</p>
            </div>
          </div>
          <div id="paypal-button-container" className="mt-4 w-full"></div>
        </div>
        <button
          onClick={handlePaymentWrap}
          className="w-full tracking-wider bg-blue-800 text-white p-6 hover:bg-blue-900 transition-colors duration-300"
        >
          CHECK OUT
        </button>
      </div>
    </div>
  );
}
