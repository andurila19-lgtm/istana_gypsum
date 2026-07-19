"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LightboxProps {
  isOpen: boolean;
  imageSrc: string;
  imageAlt: string;
  onClose: () => void;
}

export default function Lightbox({
  isOpen,
  imageSrc,
  imageAlt,
  onClose,
}: LightboxProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 md:p-8"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 rounded-full bg-white/10 p-3 text-white transition-colors duration-300 hover:bg-white/20"
            aria-label="Tutup"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Lightbox image content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative max-w-5xl w-full max-h-[85vh] aspect-[16/10] sm:aspect-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full min-h-[50vh] max-h-[80vh] flex items-center justify-center">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={1200}
                height={800}
                className="object-contain max-h-[80vh] rounded-lg shadow-2xl"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-white text-base md:text-lg font-medium">{imageAlt}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
