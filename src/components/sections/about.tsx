"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import { Hammer, Landmark, Percent, Zap } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function About() {
  const t = useTranslations("About");

  const highlights = [
    {
      icon: Hammer,
      title: t("features.team.title"),
      desc: t("features.team.desc"),
    },
    {
      icon: Landmark,
      title: t("features.quality.title"),
      desc: t("features.quality.desc"),
    },
    {
      icon: Percent,
      title: t("features.price.title"),
      desc: t("features.price.desc"),
    },
    {
      icon: Zap,
      title: t("features.speed.title"),
      desc: t("features.speed.desc"),
    },
  ];

  return (
    <section id="tentang" className="py-12 sm:py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Visual Block (Left Panel) */}
          <div className="lg:col-span-5 relative w-full aspect-[4/3] sm:aspect-video lg:aspect-square">
            {/* Main Tim Image */}
            <ScrollAnimation variant="fadeRight" className="relative z-10 w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl border border-gray-150">
              <Image
                alt="Istana Gypsum Craftsmen Team"
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
            </ScrollAnimation>

            {/* Floating Historical Badge */}
            <ScrollAnimation delay={0.3} variant="scale" className="absolute -bottom-5 right-2 sm:right-6 lg:-right-8 z-20 bg-brand-deep text-white p-3.5 sm:p-6 rounded-2xl shadow-xl flex items-center gap-3 sm:gap-4.5 border border-white/10">
              <div className="font-display text-3xl sm:text-5xl font-black text-gold-accent leading-none">
                10+
              </div>
              <div className="text-left">
                <p className="text-white text-[11px] sm:text-xs tracking-widest font-black uppercase leading-normal">
                  {t("since")}
                </p>
                <p className="text-white/60 text-[9px] sm:text-xs leading-normal mt-0.5 max-w-[130px] sm:max-w-[140px] font-sans">
                  {t("legacyDesc")}
                </p>
              </div>
            </ScrollAnimation>

            {/* Decorative gold background element */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-gold-accent opacity-10 rounded-full blur-3xl" />
          </div>

          {/* Description Block (Right Panel) */}
          <ScrollAnimation variant="fadeLeft" className="lg:col-span-7 lg:pl-8 space-y-6 sm:space-y-8 mt-4 lg:mt-0">
            <div>
              <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-2 sm:mb-4 uppercase">
                {t("badge")}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-primary leading-tight mb-3 sm:mb-6">
                {t("title")}
              </h2>
              <p className="text-on-surface-variant font-sans text-xs sm:text-base leading-relaxed">
                {t("subtitle")}
              </p>
            </div>

            {/* Value Highlights Grid (2 cols mobile) */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-6 pt-1">
              {highlights.map((item, index) => (
                <div key={index} className="flex flex-col sm:flex-row gap-2 sm:gap-4 bg-surface-container-lowest sm:bg-transparent p-2.5 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-gray-150 shadow-2xs sm:shadow-none">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-gray-900 text-xs sm:text-base leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-on-surface-variant text-[10px] sm:text-sm mt-0.5 sm:mt-1 leading-relaxed text-gray-500 line-clamp-2 sm:line-clamp-none">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
