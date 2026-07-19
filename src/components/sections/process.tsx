"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import SectionHeader from "@/components/ui/section-header";
import { useTranslations } from "next-intl";

export default function Process() {
  const t = useTranslations("Process");

  const steps = [
    {
      step: t("steps.t1"),
      title: t("steps.s1.title"),
      desc: t("steps.s1.desc"),
    },
    {
      step: t("steps.t2"),
      title: t("steps.s2.title"),
      desc: t("steps.s2.desc"),
    },
    {
      step: t("steps.t3"),
      title: t("steps.s3.title"),
      desc: t("steps.s3.desc"),
    },
    {
      step: t("steps.t4"),
      title: t("steps.s4.title"),
      desc: t("steps.s4.desc"),
    },
    {
      step: t("steps.t5"),
      title: t("steps.s5.title"),
      desc: t("steps.s5.desc"),
    },
    {
      step: t("steps.t6"),
      title: t("steps.s6.title"),
      desc: t("steps.s6.desc"),
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <ScrollAnimation>
          <SectionHeader
            title={t("title")}
            subtitle={t("badge")}
          />
        </ScrollAnimation>

        {/* Process Timeline Grid */}
        <div className="relative mt-20">
          
          {/* Connector Line (Desktop) */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-primary/10 -translate-y-1/2 hidden lg:block z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
            {steps.map((item, idx) => (
              <ScrollAnimation key={idx} delay={idx * 0.05} variant="fadeUp">
                <div className="space-y-6 text-center lg:text-left bg-surface-container-low lg:bg-transparent p-6 rounded-2xl border border-surface-container-high lg:border-none lg:p-0">
                  {/* Step badge bubble */}
                  <div className="w-12 h-12 rounded-full bg-primary text-white font-display text-sm font-extrabold flex items-center justify-center mx-auto lg:mx-0 shadow-md shadow-primary/20 relative">
                    {idx + 1}
                    <div className="absolute -inset-1.5 bg-primary/10 rounded-full animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-gold-accent font-semibold text-xs tracking-widest block uppercase">
                      {item.step}
                    </span>
                    <h4 className="font-display font-bold text-gray-900 text-lg leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-on-surface-variant text-xs sm:text-sm leading-relaxed text-gray-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
