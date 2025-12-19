import mongoose from "mongoose";
import Service from "../models/Service.js";
import ServiceDetail from "../models/ServiceDetail.js";

const MONGO_URL = "mongodb://localhost:27017/Genie";

async function seedData() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("Connected to DB");

        // Empty ServiceDetail before adding
        await ServiceDetail.deleteMany({});
        console.log("Old ServiceDetail data cleared.");

        const services = await Service.find({});
        if (!services.length) {
            console.log("No service data found!");
            return;
        }

        for (const svc of services) {
            let detailData = {
                serviceName: svc.serviceName,
                subcategories: {},
                services: []
            };

            for (const [subName, subData] of svc.subcategories.entries()) {
                let subObj = {
                    image: subData.image,
                    categories: [],
                    serviceTypes: undefined
                };

                // CASE 1: Subcategory has categories directly
                if (subData.categories?.length) {
                    subObj.categories = subData.categories.map(cat => ({
                        name: cat.name,
                        categoryImage: cat.categoryImage,
                        services: [
                            {
                                title: `${cat.name} Service`,
                                image: cat.categoryImage,
                                time: "30 mins",
                                OurPrice: "299",
                                MRP: "499",
                                description: ["Basic service", "Includes inspection"]
                            }
                        ]
                    }));
                }

                // CASE 2: Subcategory has serviceTypes
                if (subData.serviceTypes) {
                    subObj.categories = undefined;
                    subObj.serviceTypes = {};

                    for (const [typeName, typeData] of subData.serviceTypes.entries()) {
                        subObj.serviceTypes[typeName] = {
                            image: typeData.image,
                            categories: typeData.categories.map(cat => ({
                                name: cat.name,
                                categoryImage: cat.categoryImage,
                                services: [
                                    {
                                        title: `${cat.name} Service`,
                                        image: cat.categoryImage,
                                        time: "45 mins",
                                        OurPrice: "399",
                                        MRP: "599",
                                        description: ["Detailed service", "Includes full checkup"]
                                    }
                                ]
                            }))
                        };
                    }
                }

                detailData.subcategories[subName] = subObj;
            }

            // Insert final document
            await ServiceDetail.create(detailData);
        }

        console.log("ServiceDetail seeded successfully!");
        process.exit();
        
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seedData();
