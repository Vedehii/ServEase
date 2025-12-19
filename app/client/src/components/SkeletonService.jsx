import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function SkeletonService() {
  return (
    <div
      className="
        bg-white 
        shadow-md 
        rounded-2xl 
        p-6 
        flex 
        flex-col 
        items-center 
        justify-center
        border 
        border-gray-200
      "
    >
      <Skeleton className="w-40 h-40 mb-4" />

      <Skeleton width="60%" height={20} />
    </div>
  );
}

