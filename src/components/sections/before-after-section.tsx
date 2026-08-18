"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import SectionHeader from "@/components/ui/section-header";
import BeforeAfter from "@/components/ui/before-after";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

export default function BeforeAfterSection() {
  const t = useTranslations("BeforeAfter");

  return (
    <section className="py-12 sm:py-20 md:py-28 bg-surface-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Section Header */}
        <ScrollAnimation>
          <SectionHeader
            title={t("title")}
            subtitle={t("subtitle")}
          />
        </ScrollAnimation>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Key checklist items */}
          <ScrollAnimation variant="fadeLeft">
            <div className="space-y-4 sm:space-y-6">
              <span className="inline-block px-3.5 py-1 sm:px-4.5 sm:py-1.5 bg-primary/10 text-primary text-[11px] sm:text-xs font-bold rounded-md uppercase tracking-wider">
                {t("badge")}
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight font-[var(--font-display)]">
                Hasil Pemasangan Rapi &amp; Presisi di Setiap Sudut
              </h3>
              
              <ul className="space-y-4 pt-2">
                <li className="flex items-start gap-3 text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-gold-accent flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-3 h-3 text-brand-deep font-bold" />
                  </div>
                  <span className="text-sm sm:text-base leading-relaxed">
                    {t("check1")}
                  </span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-gold-accent flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-3 h-3 text-brand-deep font-bold" />
                  </div>
                  <span className="text-sm sm:text-base leading-relaxed">
                    {t("check2")}
                  </span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-gold-accent flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-3 h-3 text-brand-deep font-bold" />
                  </div>
                  <span className="text-sm sm:text-base leading-relaxed">
                    {t("check3")}
                  </span>
                </li>
              </ul>
            </div>
          </ScrollAnimation>

          {/* Interactive Before-After Slider */}
          <ScrollAnimation variant="fadeRight">
            <BeforeAfter
              beforeImage="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1200&auto=format&fit=crop"
              afterImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop"
              beforeAlt={t("before")}
              afterAlt={t("after")}
            />
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
