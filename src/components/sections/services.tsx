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
    <section id="layanan" className="py-20 md:py-28 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header Block */}
        <ScrollAnimation className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-4 uppercase">
            {t("badge")}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-primary leading-tight mb-6">
            {t("title")}
          </h2>
          <p className="text-on-surface-variant font-sans text-base sm:text-lg leading-relaxed">
            {t("subtitle")}
          </p>
        </ScrollAnimation>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <ScrollAnimation key={svc.title} delay={i * 0.05} variant="fadeUp">
              <div className="bg-surface-container-lowest p-8 rounded-2xl border border-surface-container-high hover:border-primary/20 hover:bg-white transition-all duration-300 group h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <svc.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-gray-900 mb-3 group-hover:text-primary transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed text-gray-600">
                    {svc.desc}
                  </p>
                </div>
                <div className="mt-8">
                  <a
                    href="#contact"
                    className="text-primary font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 hover:text-gold-accent transition-colors duration-200"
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
