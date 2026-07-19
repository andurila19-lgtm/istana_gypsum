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
    <section id="tentang" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Visual Block (Left Panel) */}
          <div className="lg:col-span-5 relative w-full aspect-square sm:aspect-video lg:aspect-square">
            {/* Main Tim Image */}
            <ScrollAnimation variant="fadeRight" className="relative z-10 w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-gray-150">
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
            <ScrollAnimation delay={0.3} variant="scale" className="absolute -bottom-8 -right-4 sm:right-6 lg:-right-8 z-20 bg-brand-deep text-white p-6 rounded-2xl shadow-xl flex items-center gap-4.5 border border-white/10">
              <div className="font-display text-4xl sm:text-5xl font-black text-gold-accent leading-none">
                10+
              </div>
              <div className="text-left">
                <p className="text-white text-xs tracking-widest font-black uppercase leading-normal">
                  {t("since")}
                </p>
                <p className="text-white/60 text-[10px] sm:text-xs leading-normal mt-1 max-w-[140px] font-sans">
                  {t("legacyDesc")}
                </p>
              </div>
            </ScrollAnimation>

            {/* Decorative gold background element */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-gold-accent opacity-10 rounded-full blur-3xl" />
          </div>

          {/* Description Block (Right Panel) */}
          <ScrollAnimation variant="fadeLeft" className="lg:col-span-7 lg:pl-16 space-y-8">
            <div>
              <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-4 uppercase">
                {t("badge")}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-primary leading-tight mb-6">
                {t("title")}
              </h2>
              <p className="text-on-surface-variant font-sans text-base sm:text-lg leading-relaxed">
                {t("subtitle")}
              </p>
            </div>

            {/* Value Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-gray-900 text-base leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-on-surface-variant text-sm mt-1 leading-relaxed text-gray-500">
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
