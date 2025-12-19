import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ServiceDetails = ({ service }) => {
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const navigate = useNavigate();

  if (!service) return null;

  // Helper to get image path from assets
  console.log("hello")
  const getServiceImage = (img) => {
    if (!img) return "";
    try {
      return new URL(`../assets/services/${img}`, import.meta.url).href;
    } catch {
      console.warn("Image not found:", img);
      return "";
    }
  };

  const handleSubcategorySelect = (subcategory) => {
    const sub = service.subcategories?.[subcategory];
    if (sub?.serviceTypes && Object.keys(sub.serviceTypes).length > 0) {
      setSelectedSubcategory(subcategory);
    } else {
      navigate(`/services/${service.serviceName}/${subcategory}`);
    }
  };

  const handleServiceTypeSelect = (stype) => {
    navigate(
      `/services/${service.serviceName}/${selectedSubcategory}/${stype}`
    );
  };

  return (
    <div className="p-10 pt-0 w-[40rem]">
      <h2 className="text-2xl text-center pb-8 font-bold">
        {service.serviceName}
      </h2>

      {!selectedSubcategory ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Object.keys(service.subcategories).map((sub) => (
            <button
              key={sub}
              onClick={() => handleSubcategorySelect(sub)}
              className="w-44 h-40 text-center mb-2 rounded border border-dashed border-black hover:ring-1 ring-black hover:scale-105 transition-transform duration-300 overflow-hidden"
            >
              <img
                src={getServiceImage(service.subcategories[sub].image)}
                alt={sub}
                className="w-full h-28 p-2 object-contain border-b border-dashed border-black bg-gray-100"
              />
              <h1 className="text-sm h-12 flex items-center justify-center">
                {sub}
              </h1>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {Object.keys(
            service.subcategories[selectedSubcategory].serviceTypes || {}
          ).map((stype) => (
            <button
              key={stype}
              onClick={() => handleServiceTypeSelect(stype)}
              className="w-full text-left border border-dashed border-black hover:ring-1 ring-black hover:scale-105 transition-transform duration-300 rounded overflow-hidden"
            >
              <div className="w-[28rem] h-36 flex items-center gap-4">
                <img
                  src={getServiceImage(
                    service.subcategories[selectedSubcategory].serviceTypes[stype]
                      .image
                  )}
                  alt={stype}
                  className="w-36 h-full object-cover border-r border-dashed border-black"
                />
                <h1 className="text-lg flex items-center justify-center">
                  {stype}
                </h1>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ServiceDetails;
