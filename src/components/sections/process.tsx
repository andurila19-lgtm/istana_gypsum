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
    <section className="py-12 sm:py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Section Header */}
        <ScrollAnimation>
          <SectionHeader
            title={t("title")}
            subtitle={t("badge")}
          />
        </ScrollAnimation>

        {/* Process Timeline Grid */}
        <div className="relative mt-8 sm:mt-16">
          
          {/* Connector Line (Desktop) */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-primary/10 -translate-y-1/2 hidden lg:block z-0" />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-5 lg:gap-6 relative z-10">
            {steps.map((item, idx) => (
              <ScrollAnimation key={idx} delay={idx * 0.04} variant="fadeUp">
                <div className="space-y-3 sm:space-y-5 text-center lg:text-left bg-surface-container-low lg:bg-transparent p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border border-surface-container-high lg:border-none lg:p-0 h-full flex flex-col justify-between">
                  <div>
                    {/* Step badge bubble */}
                    <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-primary text-white font-display text-xs sm:text-sm font-extrabold flex items-center justify-center mx-auto lg:mx-0 shadow-md shadow-primary/20 relative mb-2 sm:mb-4">
                      {idx + 1}
                      <div className="absolute -inset-1 bg-primary/10 rounded-full animate-pulse" />
                    </div>

                    <div className="space-y-1 sm:space-y-1.5">
                      <span className="text-gold-accent font-semibold text-[9px] sm:text-xs tracking-widest block uppercase">
                        {item.step}
                      </span>
                      <h4 className="font-display font-bold text-gray-900 text-xs sm:text-base leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-on-surface-variant text-[11px] sm:text-xs leading-relaxed text-gray-500 line-clamp-3 sm:line-clamp-none">
                        {item.desc}
                      </p>
                    </div>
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
