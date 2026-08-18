"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import SectionHeader from "@/components/ui/section-header";
import SvgMap from "@/components/ui/svg-map";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

const coverageAreas = [
  "Madiun",
  "Ponorogo",
  "Magetan",
  "Ngawi",
  "Nganjuk",
  "Kediri",
];

export default function Coverage() {
  const t = useTranslations("Coverage");

  return (
    <section className="py-12 sm:py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <ScrollAnimation>
          <SectionHeader
            title={t("title")}
            subtitle={t("subtitle")}
          />
        </ScrollAnimation>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Text panel */}
          <ScrollAnimation variant="fadeLeft">
            <div>
              <span className="inline-block px-3.5 py-1 sm:px-4.5 sm:py-1.5 bg-primary-50 text-primary text-[11px] sm:text-xs font-bold rounded-md mb-3 sm:mb-4 uppercase tracking-wider">
                {t("badge")}
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4 sm:mb-6 font-[var(--font-display)]">
                {t("title2")}
              </h3>
              <p className="text-gray-500 text-xs sm:text-base leading-relaxed mb-6 sm:mb-8">
                {t("desc")}
              </p>

              {/* Area Grid with Pins */}
              <div className="grid grid-cols-2 gap-4">
                {coverageAreas.map((area) => (
                  <div key={area} className="flex items-center gap-2.5 p-3.5 bg-gray-50 rounded-xl hover:bg-primary-50 hover:text-primary transition-all duration-300">
                    <MapPin className="w-5 h-5 text-red-500 flex-shrink-0 animate-bounce" />
                    <span className="text-xs sm:text-sm font-bold text-gray-800">{area}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-primary-50 border border-primary/10 rounded-2xl">
                <p className="text-xs font-semibold text-primary leading-relaxed">
                  {t("note")}
                </p>
              </div>
            </div>
          </ScrollAnimation>

          {/* SVG Map panel */}
          <ScrollAnimation variant="fadeRight">
            <SvgMap />
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
