"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, FileText, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

const slideshowImages = [
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
    label: "Professional Gypsum & PVC Ceiling Solutions",
  },
  {
    url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
    label: "Desain Plafon Modern & Mewah",
  },
  {
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
    label: "Partisi Ruangan & Finishing Rapi",
  },
];

export default function Hero() {
  const t = useTranslations("Hero");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % slideshowImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="beranda" className="relative pt-20 sm:pt-26 md:pt-28 pb-8 sm:pb-14 overflow-hidden bg-gray-950">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={slideshowImages[currentImageIndex].url}
              alt={slideshowImages[currentImageIndex].label}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-on-primary-fixed/90 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 w-full">
        <div className="max-w-3xl space-y-6 sm:space-y-8">
          
          {/* Badges block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2 sm:gap-2.5"
          >
            <span className="inline-flex items-center gap-1 px-3 py-1.5 sm:px-4 sm:py-2 bg-primary/25 backdrop-blur-sm border border-primary/35 text-white text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider">
              {t("badge1")}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1.5 sm:px-4 sm:py-2 bg-primary/25 backdrop-blur-sm border border-primary/35 text-white text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider">
              {t("badge2")}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1.5 sm:px-4 sm:py-2 bg-primary/25 backdrop-blur-sm border border-primary/35 text-white text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider">
              {t("badge3")}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-white font-display text-[26px] sm:text-4xl md:text-5xl lg:text-[54px] font-black leading-[1.25] tracking-tight"
          >
            {t("title")}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-white/90 font-sans text-sm sm:text-lg md:text-xl leading-relaxed max-w-2xl"
          >
            {t("subtitle")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-1"
          >
            {/* Primary WA Button */}
            <a
              href="https://wa.me/6281234567890?text=Halo%20Istana%20Gypsum%2C%20saya%20ingin%20konsultasi%20mengenai%20proyek%20plafon%2Finterior."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-5 py-3.5 sm:px-6 sm:py-4 rounded-xl font-bold text-xs sm:text-sm hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
              {t("cta2")}
            </a>

            {/* Calculator CTA */}
            <a
              href="/kalkulator-biaya"
              className="w-full sm:w-auto bg-gold-accent hover:bg-yellow-500 text-gray-950 px-5 py-3.5 sm:px-6 sm:py-4 rounded-xl font-bold text-xs sm:text-sm hover:scale-105 transition-all duration-300 shadow-md flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
              {t("cta4")}
            </a>

            {/* Portfolio Link */}
            <a
              href="/portofolio"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-5 py-3.5 sm:px-6 sm:py-4 rounded-xl font-bold text-xs sm:text-sm hover:scale-105 transition-all duration-300 border border-white/20 flex items-center justify-center gap-2"
            >
              {t("cta3")}
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
