"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import { MessageCircle, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

export default function CTA() {
  const t = useTranslations("CTA");

  return (
    <section className="py-12 sm:py-20 md:py-28 bg-gradient-to-br from-gray-900 via-primary to-gray-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <ScrollAnimation variant="fadeUp">
          <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3 sm:mb-6" style={{ fontFamily: "var(--font-display)" }}>
            {t("title")}
          </h2>
          <p className="text-white/80 text-xs sm:text-base md:text-lg mb-6 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
          <a
            href="https://wa.me/6281234567890?text=Halo%20Istana%20Gypsum%2C%20saya%20tertarik%20dengan%20layanan%20Anda"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 md:gap-3 px-6 py-3.5 md:px-10 md:py-5 bg-white hover:bg-gray-50 text-primary font-bold text-xs sm:text-base md:text-lg rounded-xl md:rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
            {t("button")}
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </ScrollAnimation>
      </div>
    </section>
  );
}
