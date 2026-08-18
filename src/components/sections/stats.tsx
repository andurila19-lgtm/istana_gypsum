"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import AnimatedCounter from "@/components/ui/animated-counter";
import { useTranslations } from "next-intl";

export default function Stats() {
  const t = useTranslations("Stats");

  const stats = [
    {
      value: 500,
      suffix: "+",
      label: t("completed"),
    },
    {
      value: 1000,
      suffix: "+",
      label: t("happy"),
    },
    {
      value: 10,
      suffix: "+",
      label: t("experience"),
    },
    {
      value: 25,
      suffix: "",
      label: t("craftsmen"),
    },
  ];

  return (
    <section className="relative z-30 -mt-6 sm:-mt-16 max-w-7xl mx-auto px-4 sm:px-8">
      <ScrollAnimation variant="fadeUp">
        <div className="glass p-5 sm:p-8 rounded-2xl soft-shadow grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={stat.label} className="space-y-1 sm:space-y-2">
              <p
                className="text-primary font-display text-3xl sm:text-5xl font-extrabold mb-0 leading-tight"
              >
                <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2} />
              </p>
              <p className="text-secondary font-display text-[10px] sm:text-xs font-bold uppercase tracking-wider leading-normal">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </ScrollAnimation>
    </section>
  );
}
