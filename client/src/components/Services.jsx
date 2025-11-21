const Services = ({ serviceImage, serviceName, onServiceClick }) => {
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
        src={serviceImage}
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
