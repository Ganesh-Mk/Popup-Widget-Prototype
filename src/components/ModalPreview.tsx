import { useEffect } from "react";
import { X } from "lucide-react";
import type { ModalConfig } from "../types/config";

interface ModalPreviewProps {
  config: ModalConfig;
  isOpen: boolean;
  onClose: () => void;
}

function ModalPreview({ config, isOpen, onClose }: ModalPreviewProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const positionClasses: Record<ModalConfig["position"], string> = {
    center: "items-center justify-center",
    top: "items-start justify-center pt-20",
    bottom: "items-end justify-center pb-20",
    "bottom-right": "items-end justify-end p-8",
  };

  return (
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 flex z-50 ${
        positionClasses[config.position]
      }`}
      onClick={onClose}
    >
      <div
        className="relative rounded-lg shadow-2xl max-w-md w-full mx-4 animate-fadeIn"
        style={{
          backgroundColor: config.backgroundColor,
          color: config.textColor,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-200 transition"
          style={{ color: config.textColor }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content */}
        <div className="p-8">
          <h3 className="text-2xl font-bold mb-4">{config.title}</h3>
          <p className="mb-6 whitespace-pre-wrap">{config.message}</p>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-md font-medium text-white hover:opacity-90 transition"
            style={{ backgroundColor: config.buttonColor }}
          >
            {config.buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalPreview;
