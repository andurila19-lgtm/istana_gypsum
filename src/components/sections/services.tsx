"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import { Hammer, Grid, Layers, Box, Paintbrush, Home } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Services() {
  const t = useTranslations("Services");

  const services = [
    {
      icon: Hammer,
      title: t("items.gypsum.title"),
      desc: t("items.gypsum.desc"),
    },
    {
      icon: Grid,
      title: t("items.pvc.title"),
      desc: t("items.pvc.desc"),
    },
    {
      icon: Layers,
      title: t("items.partition.title"),
      desc: t("items.partition.desc"),
    },
    {
      icon: Box,
      title: t("items.grc.title"),
      desc: t("items.grc.desc"),
    },
    {
      icon: Paintbrush,
      title: t("items.renovation.title"),
      desc: t("items.renovation.desc"),
    },
    {
      icon: Home,
      title: t("items.commercial.title"),
      desc: t("items.commercial.desc"),
    },
  ];

  return (
    <section id="layanan" className="py-12 sm:py-20 md:py-28 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Header Block */}
        <ScrollAnimation className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16">
          <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-2 sm:mb-4 uppercase">
            {t("badge")}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-primary leading-tight mb-3 sm:mb-6">
            {t("title")}
          </h2>
          <p className="text-on-surface-variant font-sans text-xs sm:text-base leading-relaxed">
            {t("subtitle")}
          </p>
        </ScrollAnimation>

        {/* Services Cards Grid (2 cols mobile, 3 cols tablet, 4 cols desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {services.map((svc, i) => (
            <ScrollAnimation key={svc.title} delay={i * 0.04} variant="fadeUp">
              <div className="bg-surface-container-lowest p-3.5 sm:p-6 md:p-7 rounded-xl sm:rounded-2xl border border-surface-container-high hover:border-primary/20 hover:bg-white transition-all duration-300 group h-full flex flex-col justify-between shadow-xs">
                <div>
                  <div className="w-9 h-9 sm:w-11 sm:h-11 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center text-primary mb-3 sm:mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <svc.icon className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5" />
                  </div>
                  <h3 className="font-display font-bold text-xs sm:text-base md:text-lg text-gray-900 mb-1.5 sm:mb-2.5 group-hover:text-primary transition-colors leading-snug">
                    {svc.title}
                  </h3>
                  <p className="text-on-surface-variant text-[11px] sm:text-sm leading-relaxed text-gray-600 line-clamp-3 sm:line-clamp-none">
                    {svc.desc}
                  </p>
                </div>
                <div className="mt-3 sm:mt-6">
                  <a
                    href="/layanan"
                    className="text-primary font-bold text-[10px] sm:text-xs md:text-sm inline-flex items-center gap-1 hover:text-gold-accent transition-colors duration-200"
                  >
                    {t("learnMore")} →
                  </a>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
