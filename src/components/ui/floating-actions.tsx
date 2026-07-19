"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

export default function FloatingActions() {
  const t = useTranslations("Floating");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/6281234567890?text=Halo%20Istana%20Gypsum%2C%20saya%20ingin%20konsultasi%20mengenai%20proyek%20plafon%2Finterior."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group relative"
        aria-label={t("whatsapp")}
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-16 bg-gray-900/90 text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-gray-800 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          {t("whatsapp")}
        </span>
      </a>

      {/* Call Button */}
      <a
        href="tel:+6281234567890"
        className="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group relative"
        aria-label={t("call")}
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-16 bg-gray-900/90 text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-gray-800 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          {t("call")}
        </span>
      </a>

      {/* Back to Top Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="w-14 h-14 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group relative"
            aria-label={t("top")}
          >
            <ArrowUp className="w-6 h-6" />
            <span className="absolute right-16 bg-gray-900/90 text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-gray-800 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
              {t("top")}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
