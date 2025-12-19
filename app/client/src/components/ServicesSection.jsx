import { useEffect, useState } from "react";
import Services from "./Services";
import SkeletonService from "./SkeletonService";
import { SkeletonTheme } from "react-loading-skeleton";
import PortalLayout from "./PortalLayout";
import ServiceDetails from "./ServiceDetails";

export default function ServicesSection() {
  const [servicesData, setServicesData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setIsLoading(true);

        // Fetch FROM YOUR BACKEND ROUTE
        const response = await fetch("http://localhost:5000/api/services");
        const data = await response.json();

        // Sort based on order if it exists
        const sorted = data.sort((a, b) => (a.order || 0) - (b.order || 0));

        setServicesData(sorted);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchServices();
  }, []);

  const getServiceImage = (img) => {
  try {
    return new URL(`../assets/services/${img}`, import.meta.url).href;
  } catch {
    return "";
  }
};
console.log("hello 2")

  // When a service is clicked → fetch service DETAILS
  const handleServiceClick = async (service) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/services/${service.serviceName}/details`
      );
      const detailData = await response.json();

      setSelectedService(detailData);
    } catch (error) {
      console.error("Error fetching service details:", error);
    }
  };

  return (
    <>
      <div id="services" className="px-6 py-10">
  <h1 className="text-4xl font-bold text-center mb-10">
    OUR SERVICES
  </h1>

  <SkeletonTheme baseColor="#e5e7eb" highlightColor="#f3f4f6">
    <div
      className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        lg:grid-cols-3 
        gap-8 
        w-full
      "
    >
      {isLoading
        ? Array(3)
            .fill()
            .map((_, index) => <SkeletonService key={index} />)
        : servicesData.map((service) => (
            <div
              key={service._id}
              className="
                bg-white 
                shadow-lg 
                rounded-2xl 
                p-6 
                flex 
                flex-col 
                items-center 
                justify-center
                hover:shadow-2xl 
                transition-all 
                duration-300 
                cursor-pointer
                border 
                border-gray-200
                hover:scale-[1.03]
              "
              onClick={() => handleServiceClick(service)}
            >
              <img
                src={getServiceImage(service.serviceImage)}
                alt={service.serviceName}
                className="
                  w-40 
                  h-40 
                  object-contain 
                  mb-4
                "
              />
              <h3 className="text-xl font-semibold text-gray-800">
                {service.serviceName}
              </h3>
            </div>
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
