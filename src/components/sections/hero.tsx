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
    <section id="beranda" className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center overflow-hidden bg-gray-950">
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
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 w-full mt-4">
        <div className="max-w-3xl space-y-8">
          
          {/* Badges block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2.5"
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary/20 backdrop-blur-sm border border-primary/30 text-white text-xs font-bold rounded-full uppercase tracking-wider">
              {t("badge1")}
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary/20 backdrop-blur-sm border border-primary/30 text-white text-xs font-bold rounded-full uppercase tracking-wider">
              {t("badge2")}
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary/20 backdrop-blur-sm border border-primary/30 text-white text-xs font-bold rounded-full uppercase tracking-wider">
              {t("badge3")}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-white font-display text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-black leading-tight tracking-tight"
          >
            {t("title")}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-white/90 font-sans text-base sm:text-lg md:text-xl leading-relaxed"
          >
            {t("subtitle")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            {/* Button 1 */}
            <a
              href="https://wa.me/6281234567890?text=Halo%20Istana%20Gypsum"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-container text-on-primary-container px-4 py-2.5 md:px-6 md:py-4 rounded-lg md:rounded-xl font-bold text-xs md:text-sm hover:bg-brand-deep hover:scale-105 transition-all duration-300 shadow-md flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />
              {t("cta1")}
            </a>
            
            {/* Button 2 */}
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 md:px-6 md:py-4 rounded-lg md:rounded-xl font-bold text-xs md:text-sm hover:scale-105 transition-all duration-300 shadow-md flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
              {t("cta2")}
            </a>

            {/* Button 3 */}
            <a
              href="#portofolio"
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2.5 md:px-6 md:py-4 rounded-lg md:rounded-xl font-bold text-xs md:text-sm hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
            >
              {t("cta3")}
              <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </a>

            {/* Button 4 */}
            <a
              href="#contact"
              className="bg-gold-accent hover:bg-yellow-600 text-gray-900 px-4 py-2.5 md:px-6 md:py-4 rounded-lg md:rounded-xl font-bold text-xs md:text-sm hover:scale-105 transition-all duration-300 shadow-md flex items-center gap-2"
            >
              <FileText className="w-4 h-4 md:w-5 md:h-5" />
              {t("cta4")}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
