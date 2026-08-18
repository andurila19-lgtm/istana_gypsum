"use client";

import ScrollAnimation from "@/components/ui/scroll-animation";
import { Star } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Testimonials() {
  const t = useTranslations("Testimonials");

  const testimonials = [
    {
      name: t("items.t1.name"),
      role: t("items.t1.role"),
      content: t("items.t1.content"),
      rating: 5,
      date: t("date1"),
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbV3KvPPRtxwVjNC3BFEwDCzI37tpjSLzU3NTzwg1IFXZHYg1OCqOyxwMa_doflwm47ysBy-xYCHtqdG2zqgj4A_3vcuMwtvWZeGFY0VeWI1y8Bb9drFp-S3BA2zaDfFgflMnMJhIC1RcYwQ6fDIXdMClvmd8RaqjbfkpoS4P4PINdvLlfURMDVfIKthLQ8x3buG5DncF7jAy9UlCw1_ERSWZcUflXhg-CnVGJ47HVuB554UWTxxzxSrWR9z7TgmG5Ou0fVSgt1Vc",
    },
    {
      name: t("items.t2.name"),
      role: t("items.t2.role"),
      content: t("items.t2.content"),
      rating: 5,
      date: t("date2"),
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPPcjEbr0Hunagmli0-EV5HqcEQx499xs-Z5zLUddhOOcEC5WPm1q_YJRF4AH9FwOo9ZPfgR54kPdJu6vNxZt7wZhvGpThwIzWQT1zKeiAknQhUB7T-GtjnGGlV5U8-N3R9nTcvvqgxOKiY5ro2B1s6P-sQpjqzJaTetXBjwu9xailSfiKvct0vg3J70WBEKKzdzN0nwnIN0YNaTtPUt_v9xHeUejHp1Qc_o7e0wa6l4X5xnqvD9aZhqJHhBe7leScG3HE-frevlI",
    },
    {
      name: t("items.t3.name"),
      role: t("items.t3.role"),
      content: t("items.t3.content"),
      rating: 5,
      date: t("date3"),
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDX-ofvcgonlyAwGNv0Mu09uNqRTKwBIMVOSKNbe66mQiLXTaKW66ZtJ0zeLrGbraZEmKF-K7-hxZq5nXsksLwiOxlJ1xkrpht2hp9sjkkoXClwTLqg1AX2qiKUMfx9eYMUqkO9hK84veqH0jAgqTY3sJhptdT1bB-5TpFwBh20FiEFEz3iqfRNxmKalc_rQjEDMUok9hm46THaCvLesCOILMy0ksyPde_r5DiYlObIG64996zjWCvKIRsI9OqXy81k25Tcfrcs5w8",
    },
    {
      name: "Drs. Bambang S.",
      role: "Owner Kafe & Resto, Ponorogo",
      content: "Plafon drop ceiling dengan hidden LED di kafe saya selesai tepat waktu. Pengunjung sangat memuji suasananya. Sangat profesional!",
      rating: 5,
      date: "1 bulan lalu",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
    },
  ];

  return (
    <section id="testimoni" className="py-12 sm:py-20 md:py-28 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Header block */}
        <ScrollAnimation className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-12 md:mb-16 gap-4 sm:gap-6">
          <div>
            <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-2 sm:mb-4 uppercase">
              {t("badge")}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-primary leading-tight">
              {t("title")}
            </h2>
          </div>
          
          {/* Mock Google Review Overall Rating Badge */}
          <div className="flex items-center gap-3 bg-white border border-gray-150 p-3.5 sm:p-4.5 rounded-2xl shadow-sm">
            <span className="text-xl sm:text-2xl font-black text-gray-900 leading-none">4.9</span>
            <div>
              <div className="flex text-amber-500 gap-0.5 mb-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
                {t("ratingSub")}
              </p>
            </div>
          </div>
        </ScrollAnimation>

        {/* Reviews Grid (2 cols mobile, 3 cols tablet, 4 cols desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {testimonials.map((t, i) => (
            <ScrollAnimation key={t.name} delay={i * 0.04} variant="fadeUp">
              <div className="bg-surface-container-lowest p-3.5 sm:p-6 rounded-xl sm:rounded-2xl border border-surface-container-high soft-shadow h-full flex flex-col justify-between relative group hover:border-primary/20 transition-all duration-300 shadow-xs">
                
                {/* Google logo watermark badge */}
                <div className="absolute top-3.5 right-3.5 sm:top-6 sm:right-6 text-gray-300 font-extrabold text-xs sm:text-sm select-none group-hover:text-primary/25 transition-colors">
                  <span className="text-blue-500">G</span>
                  <span className="text-red-500">o</span>
                  <span className="text-yellow-500">o</span>
                  <span className="text-blue-500">g</span>
                  <span className="text-green-500">l</span>
                  <span className="text-red-500">e</span>
                </div>

                <div>
                  {/* Rating Stars */}
                  <div className="flex text-amber-500 gap-0.5 mb-2 sm:mb-3">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  
                  {/* Testimonial Content */}
                  <p className="text-on-surface-variant font-sans text-[11px] sm:text-sm leading-relaxed mb-4 sm:mb-6 italic text-gray-600 line-clamp-4 sm:line-clamp-none">
                    &ldquo;{t.content}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-2.5 sm:gap-3.5 pt-3 sm:pt-4 border-t border-surface-container-high">
                  <div className="relative w-8 h-8 sm:w-11 sm:h-11 rounded-full overflow-hidden shrink-0 border border-gray-100">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="44px"
                    />
                  </div>
                  <div className="w-full overflow-hidden">
                    <div className="flex justify-between items-center w-full">
                      <p className="font-display font-bold text-primary text-xs sm:text-sm truncate">
                        {t.name}
                      </p>
                    </div>
                    <p className="text-on-surface-variant text-[10px] sm:text-xs text-gray-400 mt-0.5 truncate">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
