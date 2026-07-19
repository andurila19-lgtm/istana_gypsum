"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import { useTranslations } from "next-intl";
import {
  ShieldCheck,
  Users,
  Coins,
  Clock,
  Sparkles,
  MessageCircle,
  Check,
} from "lucide-react";

export default function WhyUs() {
  const t = useTranslations("Trust");

  const reasons = [
    {
      icon: ShieldCheck,
      title: t("items.material.title"),
      description: t("items.material.desc"),
    },
    {
      icon: Users,
      title: t("items.team.title"),
      description: t("items.team.desc"),
    },
    {
      icon: Coins,
      title: t("items.price.title"),
      description: t("items.price.desc"),
    },
    {
      icon: Clock,
      title: t("items.time.title"),
      description: t("items.time.desc"),
    },
    {
      icon: Sparkles,
      title: t("items.warranty.title"),
      description: t("items.warranty.desc"),
    },
    {
      icon: MessageCircle,
      title: t("items.consult.title"),
      description: t("items.consult.desc"),
    },
  ];

  return (
    <section id="trust" className="py-20 bg-white">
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

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <ScrollAnimation key={reason.title} delay={i * 0.05} variant="fadeUp">
              <div className="bg-surface-container-low p-8 rounded-2xl border border-surface-container-high hover:border-primary/20 hover:bg-white transition-all duration-300 group h-full flex flex-col justify-between">
                <div>
                  {/* Icon and check mark header */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <reason.icon className="w-6 h-6" />
                    </div>
                    <div className="w-6 h-6 rounded-full bg-gold-accent flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-brand-deep font-bold" />
                    </div>
                  </div>

                  {/* Text details */}
                  <h3 className="font-display font-bold text-xl text-gray-900 mb-3 group-hover:text-primary transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed text-gray-600">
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
