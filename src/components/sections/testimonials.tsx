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
  ];

  return (
    <section id="testimoni" className="py-20 md:py-28 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header block */}
        <ScrollAnimation className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-4 uppercase">
              {t("badge")}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-primary leading-tight">
              {t("title")}
            </h2>
          </div>
          
          {/* Mock Google Review Overall Rating Badge */}
          <div className="flex items-center gap-3.5 bg-white border border-gray-150 p-4.5 rounded-2xl shadow-sm">
            <span className="text-2xl font-black text-gray-900 leading-none">4.9</span>
            <div>
              <div className="flex text-amber-500 gap-0.5 mb-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
                {t("ratingSub")}
              </p>
            </div>
          </div>
        </ScrollAnimation>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <ScrollAnimation key={t.name} delay={i * 0.08} variant="fadeUp">
              <div className="bg-surface-container-lowest p-8 rounded-2xl border border-surface-container-high soft-shadow h-full flex flex-col justify-between relative group hover:border-primary/20 transition-all duration-300">
                
                {/* Google logo watermark badge */}
                <div className="absolute top-8 right-8 text-gray-300 font-extrabold text-sm select-none group-hover:text-primary/25 transition-colors">
                  <span className="text-blue-500">G</span>
                  <span className="text-red-500">o</span>
                  <span className="text-yellow-500">o</span>
                  <span className="text-blue-500">g</span>
                  <span className="text-green-500">l</span>
                  <span className="text-red-500">e</span>
                </div>

                <div>
                  {/* Rating Stars */}
                  <div className="flex text-amber-500 gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4.5 h-4.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  
                  {/* Testimonial Content */}
                  <p className="text-on-surface-variant font-sans text-sm sm:text-base leading-relaxed mb-8 italic text-gray-600">
                    &ldquo;{t.content}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-6 border-t border-surface-container-high">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-gray-100">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="w-full">
                    <div className="flex justify-between items-center w-full">
                      <p className="font-display font-bold text-primary text-sm sm:text-base">
                        {t.name}
                      </p>
                      <span className="text-[10px] text-gray-400 font-medium shrink-0">
                        {t.date}
                      </span>
                    </div>
                    <p className="text-on-surface-variant text-xs text-gray-400 mt-0.5 leading-none">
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
