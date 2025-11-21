import { useEffect, useState } from "react";
import Services from "./Services";
import SkeletonService from "./SkeletonService";
import { SkeletonTheme } from "react-loading-skeleton";
import PortalLayout from "./PortalLayout";
import ServiceDetails from "./ServiceDetails";
import plumber from "../assets/services/plumber.jpeg";

// --- Mock Services Data ---
const MOCK_SERVICES = [
  {
    _id: "1",
    serviceName: "AC Repair",
    serviceImage: plumber,
    order: 1,
    subcategories: {
      "AC Installation": { image: plumber, serviceTypes: { "Type A": { image: plumber } } },
      "AC Maintenance": { image: plumber, serviceTypes: { "Type B": { image: plumber } } },
    },
  },
  {
    _id: "2",
    serviceName: "Plumber",
    serviceImage: plumber,
    order: 2,
    subcategories: {
      "Pipe Repair": { image: plumber },
      "Leak Fixing": { image: plumber },
    },
  },
];

export default function ServicesSection() {
  const [servicesData, setServicesData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      const sorted = MOCK_SERVICES.sort((a, b) => a.order - b.order);
      setServicesData(sorted);
      setIsLoading(false);
    }, 500);
  }, []);

  const handleServiceClick = (service) => {
    setSelectedService(service);
  };

  return (
    <>
      <div id="services" className="p-8">
        <h1 className="text-4xl py-4 font-bold text-center">OUR SERVICES</h1>
        <SkeletonTheme baseColor="#bfdbfe" highlightColor="#F5F5DC">
          <div className="w-full grid grid-cols-1 min-[425px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 py-4 text-center text-sm border-t border-black">
            {isLoading
              ? Array(6)
                  .fill()
                  .map((_, index) => <SkeletonService key={index} />)
              : servicesData.map((service) => (
                  <Services
                    key={service._id}
                    serviceImage={service.serviceImage}
                    serviceName={service.serviceName}
                    onServiceClick={() => handleServiceClick(service)}
                  />
                ))}
          </div>
        </SkeletonTheme>
      </div>

      <PortalLayout
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
      >
        {selectedService && <ServiceDetails service={selectedService} />}
      </PortalLayout>
    </>
  );
}
