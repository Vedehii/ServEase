// PortalLayout.jsx
import { useEffect, useRef } from "react";
import { IoClose } from "react-icons/io5";

export default function PortalLayout({ isOpen, onClose, children }) {
  const portalRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (contentRef.current && !contentRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden"; // ✅ prevent background scroll
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "auto";
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={portalRef}
      className="fixed inset-0 flex items-center justify-center backdrop-brightness-50 backdrop-blur-[2.5px] select-none z-50 transition-all duration-300"
    >
      <div
        ref={contentRef}
        className="max-h-[75%] bg-white outline-dotted outline-1 rounded-md shadow-2xl overflow-auto transition-all duration-300"
      >
        <div className="flex justify-end py-5 pr-5">
          <div
            onClick={onClose}
            className="outline-dotted outline-1 rounded-lg p-1 hover:bg-stone-300 hover:outline transition-all duration-300 cursor-pointer"
          >
            <IoClose size={20} />
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
