"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import { Handshake, Target, ShieldCheck, Briefcase } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Partnership() {
  const t = useTranslations("Partnership");

  const pillars = [
    {
      icon: Target,
      title: t("p1Title"),
      desc: t("p1Desc"),
    },
    {
      icon: Handshake,
      title: t("p2Title"),
      desc: t("p2Desc"),
    },
    {
      icon: ShieldCheck,
      title: t("p3Title"),
      desc: t("p3Desc"),
    },
    {
      icon: Briefcase,
      title: "Harga Grosir Kontraktor",
      desc: "Penawaran harga borongan dan suplai material partai besar khusus mitra rekanan.",
    },
  ];

  return (
    <section id="partnership" className="py-12 sm:py-20 md:py-28 bg-gray-50 border-t border-gray-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Header Block */}
        <ScrollAnimation className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16">
          <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-2 sm:mb-4 uppercase">
            {t("badge")}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-primary leading-tight mb-3 sm:mb-6">
            {t("title")}
          </h2>
          <p className="text-on-surface-variant font-sans text-xs sm:text-base leading-relaxed text-gray-600">
            {t("subtitle")}
          </p>
        </ScrollAnimation>

        {/* Pillars Grid (2 cols mobile, 3 cols tablet, 4 cols desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 mb-8 sm:mb-12">
          {pillars.map((pillar, idx) => (
            <ScrollAnimation key={idx} delay={idx * 0.04} variant="fadeUp">
              <div className="bg-white p-3.5 sm:p-6 md:p-7 rounded-xl sm:rounded-2xl border border-gray-200 hover:border-primary/20 hover:shadow-lg transition-all duration-300 h-full flex flex-col justify-between shadow-xs">
                <div>
                  <div className="w-8 h-8 sm:w-11 sm:h-11 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center text-primary mb-3 sm:mb-5">
                    <pillar.icon className="w-4 h-4 sm:w-5.5 sm:h-5.5" />
                  </div>
                  <h3 className="font-display font-bold text-xs sm:text-base md:text-lg text-gray-900 mb-1.5 sm:mb-2.5 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-on-surface-variant text-[11px] sm:text-sm leading-relaxed text-gray-500 line-clamp-3 sm:line-clamp-none">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Call to Action Button */}
        <ScrollAnimation className="text-center mt-12">
          <a
            href="https://wa.me/6281234567890?text=Halo%20Istana%20Gypsum%2C%20saya%20tertarik%20bekerjasama%20untuk%20proyek%20B2B%2FKemitraan."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 md:gap-2.5 px-5 py-3 md:px-8 md:py-4 bg-primary hover:bg-brand-deep text-white font-display font-bold text-xs md:text-sm rounded-xl md:rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl"
          >
            <Briefcase className="w-4 h-4 md:w-5 md:h-5" />
            {t("cta")}
          </a>
        </ScrollAnimation>
      </div>
    </section>
  );
}
