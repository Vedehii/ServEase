import mongoose from "mongoose";
import dotenv from "dotenv";
import Service from "../models/service.js";

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI;   // <-- USE THIS

if (!MONGO_URI) {
  console.error("❌ ERROR: MONGODB_URI not found in .env");
  process.exit(1);
}

const servicesData = [
  {
    serviceName: "AC Services",
    serviceImage: "ac.png",
    order: 1,
    subcategories: {
      "Repair & Service": {
        image: "repair.png",
        categories: [
          { name: "AC Repair", categoryImage: "ac_repair.png", services: [] },
          { name: "AC Gas Refill", categoryImage: "gas_refill.png", services: [] },
          { name: "AC Regular Service", categoryImage: "regular_service.png", services: [] }
        ]
      },
      "Installation & Uninstallation": {
        image: "install.png",
        categories: [
          { name: "AC Installation", categoryImage: "install_service.png", services: [] },
          { name: "AC Uninstallation", categoryImage: "uninstall.png", services: [] }
        ]
      }
    }
  },
  {
    serviceName: "Plumbing",
    serviceImage: "plumbing.png",
    order: 2,
    subcategories: {
      "Tap & Mixer": {
        image: "tap.png",
        categories: [
          { name: "Tap Repair", categoryImage: "tap_repair.png", services: [] },
          { name: "Tap Installation", categoryImage: "tap_install.png", services: [] }
        ]
      },
      "Leaks & Blockage": {
        image: "leak.png",
        categories: [
          { name: "Leakage Fix", categoryImage: "leak_fix.png", services: [] },
          { name: "Blockage Removal", categoryImage: "blockage.png", services: [] }
        ]
      }
    }
  },
  {
    serviceName: "Cleaning",
    serviceImage: "cleaning.png",
    order: 3,
    subcategories: {
      "Home Cleaning": {
        image: "home_cleaning.png",
        categories: [
          { name: "Deep Cleaning", categoryImage: "deep_cleaning.png", services: [] },
          { name: "Kitchen Cleaning", categoryImage: "kitchen_cleaning.png", services: [] },
          { name: "Bathroom Cleaning", categoryImage: "bathroom_cleaning.png", services: [] }
        ]
      }
    }
  }
];

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to DB");

    await Service.deleteMany();
    console.log("🗑 Cleared old services");

    await Service.insertMany(servicesData);
    console.log("🌱 Inserted new services");

    process.exit();
  } catch (err) {
    console.error("❌ Seeder Error:", err);
    process.exit(1);
  }
};

seed();
