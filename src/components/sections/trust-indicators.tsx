"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import SectionHeader from "@/components/ui/section-header";
import { Star, ShieldCheck, Trophy } from "lucide-react";
import { useTranslations } from "next-intl";

const googleReviews = [
  {
    name: "Hendra Wijaya",
    review: "Survei lokasi cepat dan pembuatan estimasi RAB transparan. Hasil pemasangan plafon PVC di ruko saya sangat rapi.",
    stars: 5,
    date: "1 minggu lalu",
  },
  {
    name: "Riana Kusuma",
    review: "Rekomendasi terbaik untuk plafon rumah minimalis. Pengerjaannya presisi, bersih dari debu setelah serah terima proyek.",
    stars: 5,
    date: "2 minggu lalu",
  },
];

const partners = [
  "Adhi Karya (Partner)",
  "WIKA (Partner)",
  "Jayaboard (Supplier)",
  "Elephant Gypsum (Supplier)",
  "Knauf Gypsum (Supplier)",
  "Indal (Supplier)",
];

export default function TrustIndicators() {
  const t = useTranslations("Trust");

  const certificates = [
    {
      icon: Trophy,
      title: t("cert1Title"),
      desc: t("cert1Desc"),
    },
    {
      icon: ShieldCheck,
      title: t("cert2Title"),
      desc: t("cert2Desc"),
    },
  ];

  return (
    <section className="py-12 sm:py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <ScrollAnimation>
          <SectionHeader
            title={t("title")}
            subtitle={t("subtitle")}
          />
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 items-start">
          {/* Certificates */}
          <ScrollAnimation variant="fadeLeft" className="lg:col-span-1 space-y-6">
            <h4 className="text-gray-900 font-bold text-lg mb-4 font-[var(--font-display)] flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              {t("certTitle")}
            </h4>
            <div className="space-y-4">
              {certificates.map((cert) => (
                <div key={cert.title} className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                    <cert.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-gray-900 font-bold text-sm">{cert.title}</h5>
                    <p className="text-gray-500 text-xs mt-1.5 leading-relaxed">{cert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollAnimation>

          {/* Google Reviews */}
          <ScrollAnimation variant="fadeUp" className="lg:col-span-1 space-y-6">
            <h4 className="text-gray-900 font-bold text-lg mb-4 font-[var(--font-display)] flex items-center gap-2">
              <span className="text-primary font-black">G</span>
              {t("reviewsTitle")}
            </h4>
            <div className="space-y-4">
              {googleReviews.map((rev) => (
                <div key={rev.name} className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-900 font-bold text-sm">{rev.name}</span>
                    <span className="text-gray-400 text-[10px]">{rev.date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: rev.stars }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed italic">&ldquo;{rev.review}&rdquo;</p>
                </div>
              ))}
            </div>
          </ScrollAnimation>

          {/* Partner & Client logos grid */}
          <ScrollAnimation variant="fadeRight" className="lg:col-span-1 space-y-4 sm:space-y-6">
            <h4 className="text-gray-900 font-bold text-base sm:text-lg mb-3 sm:mb-4 font-[var(--font-display)]">{t("partnerTitle")}</h4>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {partners.map((partner) => (
                <div
                  key={partner}
                  className="bg-white border border-gray-150 py-3 sm:py-4 px-2 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xs hover:border-primary/30 transition-colors"
                >
                  <span className="text-gray-600 hover:text-gray-900 text-[11px] sm:text-xs font-bold text-center transition-colors select-none">
                    {partner}
                  </span>
                </div>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
