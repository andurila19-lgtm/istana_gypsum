"use client";

import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import ScrollAnimation from "@/components/ui/scroll-animation";
import { useTranslations } from "next-intl";

export default function FAQ() {
  const t = useTranslations("FAQ");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: t("q1.q"),
      answer: t("q1.a"),
    },
    {
      question: t("q2.q"),
      answer: t("q2.a"),
    },
    {
      question: t("q3.q"),
      answer: t("q3.a"),
    },
    {
      question: t("q4.q"),
      answer: t("q4.a"),
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 sm:py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Panel */}
          <ScrollAnimation variant="fadeLeft" className="space-y-4 sm:space-y-6">
            <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-2 sm:mb-4 uppercase">
              {t("badge")}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-primary leading-tight">
              {t("title")}
            </h2>
            <p className="text-on-surface-variant font-sans text-xs sm:text-base leading-relaxed max-w-md">
              {t("desc")}
            </p>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex bg-primary-container text-on-primary-container px-5 py-3 sm:px-6 sm:py-3 rounded-xl font-bold items-center gap-2 hover:scale-105 transition-all shadow-sm text-xs sm:text-sm"
            >
              {t("cta")} <ArrowRight className="w-4 h-4" />
            </a>
          </ScrollAnimation>

          {/* FAQ Accordions */}
          <ScrollAnimation variant="fadeRight" className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  className="border-b border-surface-container-high pb-4 transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFAQ(i)}
                    className="w-full flex justify-between items-center text-left py-4 hover:text-primary transition-colors duration-300 focus:outline-none"
                  >
                    <span className="font-display font-bold text-lg md:text-xl text-gray-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 transition-transform duration-350 ${
                        isOpen ? "transform rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-on-surface-variant font-sans text-sm sm:text-base leading-relaxed py-4 text-gray-600">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
