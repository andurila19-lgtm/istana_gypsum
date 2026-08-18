"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import { useTranslations } from "next-intl";
import {
  ShieldCheck,
  Users,
  Coins,
  Clock,
  Award,
  MessageCircle,
  Check,
} from "lucide-react";

export default function WhyUs() {
  const t = useTranslations("Trust");

  const reasons = [
    {
      icon: Users,
      title: t("items.team.title"),
      description: t("items.team.desc"),
    },
    {
      icon: MessageCircle,
      title: t("items.consult.title"),
      description: t("items.consult.desc"),
    },
    {
      icon: Coins,
      title: t("items.price.title"),
      description: t("items.price.desc"),
    },
    {
      icon: Award,
      title: t("items.warranty.title"),
      description: t("items.warranty.desc"),
    },
  ];

  return (
    <section id="trust" className="py-12 sm:py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

        {/* Header Block */}
        <ScrollAnimation className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16">
          <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-2 sm:mb-4 uppercase">
            {t("badge")}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-primary leading-tight mb-3 sm:mb-6">
            Kenapa Memilih Istana Gypsum?
          </h2>
          <p className="text-on-surface-variant font-sans text-xs sm:text-base leading-relaxed">
            {t("subtitle")}
          </p>
        </ScrollAnimation>

        {/* Reasons Grid (2 cols mobile, 3 cols tablet, 4 cols desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {reasons.map((reason, i) => (
            <ScrollAnimation key={reason.title} delay={i * 0.04} variant="fadeUp">
              <div className="bg-surface-container-low p-3.5 sm:p-6 md:p-7 rounded-xl sm:rounded-2xl border border-surface-container-high hover:border-primary/20 hover:bg-white transition-all duration-300 group h-full flex flex-col justify-between shadow-xs">
                <div>
                  {/* Icon and check mark header */}
                  <div className="flex justify-between items-start mb-3 sm:mb-5">
                    <div className="w-8 h-8 sm:w-11 sm:h-11 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <reason.icon className="w-4 h-4 sm:w-5.5 sm:h-5.5" />
                    </div>
                    <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gold-accent flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-brand-deep font-bold" />
                    </div>
                  </div>

                  {/* Text details */}
                  <h3 className="font-display font-bold text-xs sm:text-base md:text-lg text-gray-900 mb-1.5 sm:mb-2.5 group-hover:text-primary transition-colors leading-snug">
                    {reason.title}
                  </h3>
                  <p className="text-on-surface-variant text-[11px] sm:text-sm leading-relaxed text-gray-600 line-clamp-3 sm:line-clamp-none">
                    {reason.description}
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
