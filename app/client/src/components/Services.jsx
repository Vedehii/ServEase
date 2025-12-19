const Services = ({ serviceImage, serviceName, onServiceClick }) => {
  // Helper to get image path from assets
  const getServiceImage = (img) => {
    if (!img) return "";
    try {
      return new URL(`../assets/services/${img}`, import.meta.url).href;
    } catch {
      console.warn("Image not found:", img);
      return "";
    }
  };

  return (
    <div
      onClick={onServiceClick}
      className="
        bg-red 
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
    >
      <img
        src={getServiceImage(serviceImage)}
        alt={serviceName}
        className="
          w-40 
          h-40 
          object-contain 
          mb-4
        "
      />

      <h1 className="text-lg font-semibold text-gray-800 text-center">
        {serviceName}
      </h1>
    </div>
  );
};

export default Services;
