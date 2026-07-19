"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollAnimation from "@/components/ui/scroll-animation";
import Lightbox from "@/components/ui/lightbox";
import { useTranslations } from "next-intl";

interface ProjectItem {
  titleKey: string;
  categoryKey: string;
  type: "Rumah" | "Kantor" | "Cafe" | "Masjid" | "Sekolah" | "Hotel";
  image: string;
  descKey: string;
}

const projects: ProjectItem[] = [
  // Hotel (3)
  {
    titleKey: "p1.title",
    categoryKey: "p1.category",
    type: "Hotel",
    descKey: "p1.desc",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    titleKey: "p2.title",
    categoryKey: "p2.category",
    type: "Hotel",
    descKey: "p2.desc",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800&auto=format&fit=crop",
  },
  {
    titleKey: "p3.title",
    categoryKey: "p3.category",
    type: "Hotel",
    descKey: "p3.desc",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
  },
  // Rumah (3)
  {
    titleKey: "p4.title",
    categoryKey: "p4.category",
    type: "Rumah",
    descKey: "p4.desc",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
  },
  {
    titleKey: "p5.title",
    categoryKey: "p5.category",
    type: "Rumah",
    descKey: "p5.desc",
    image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=800&auto=format&fit=crop",
  },
  {
    titleKey: "p6.title",
    categoryKey: "p6.category",
    type: "Rumah",
    descKey: "p6.desc",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop",
  },
  // Kantor (3)
  {
    titleKey: "p7.title",
    categoryKey: "p7.category",
    type: "Kantor",
    descKey: "p7.desc",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop",
  },
  {
    titleKey: "p8.title",
    categoryKey: "p8.category",
    type: "Kantor",
    descKey: "p8.desc",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=800&auto=format&fit=crop",
  },
  {
    titleKey: "p9.title",
    categoryKey: "p9.category",
    type: "Kantor",
    descKey: "p9.desc",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
  },
  // Cafe (2)
  {
    titleKey: "p10.title",
    categoryKey: "p10.category",
    type: "Cafe",
    descKey: "p10.desc",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop",
  },
  {
    titleKey: "p11.title",
    categoryKey: "p11.category",
    type: "Cafe",
    descKey: "p11.desc",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
  },
  // Masjid (2)
  {
    titleKey: "p12.title",
    categoryKey: "p12.category",
    type: "Masjid",
    descKey: "p12.desc",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop",
  },
  {
    titleKey: "p13.title",
    categoryKey: "p13.category",
    type: "Masjid",
    descKey: "p13.desc",
    image: "https://images.unsplash.com/photo-1564507592937-25994a9015b2?q=80&w=800&auto=format&fit=crop",
  },
  // Sekolah (2)
  {
    titleKey: "p14.title",
    categoryKey: "p14.category",
    type: "Sekolah",
    descKey: "p14.desc",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
  },
  {
    titleKey: "p15.title",
    categoryKey: "p15.category",
    type: "Sekolah",
    descKey: "p15.desc",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Portfolio() {
  const t = useTranslations("Portfolio");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const categories = [
    { label: t("categories.all"), value: "Semua" },
    { label: t("categories.home"), value: "Rumah" },
    { label: t("categories.office"), value: "Kantor" },
    { label: t("categories.cafe"), value: "Cafe" },
    { label: t("categories.mosque"), value: "Masjid" },
    { label: t("categories.school"), value: "Sekolah" },
    { label: t("categories.hotel"), value: "Hotel" },
  ];

  const filteredProjects =
    activeCategory === "Semua"
      ? projects
      : projects.filter((project) => project.type === activeCategory);

  return (
    <section id="portofolio" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-4 uppercase">
              {t("badge")}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-primary leading-tight">
              {t("title")}
            </h2>
          </div>
          
          {/* Categories Tab Navigation */}
          <div className="flex flex-wrap gap-2.5 overflow-x-auto pb-2 scrollbar-hide w-full md:w-auto">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setActiveCategory(category.value)}
                className={`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 ${
                  activeCategory === category.value
                    ? "bg-primary text-white shadow-md shadow-primary/25 scale-105"
                    : "bg-surface-container-high text-on-surface-variant hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pinterest style Masonry Gallery columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredProjects.map((project, i) => {
            const projTitle = t(`projects.${project.titleKey}`);
            const projCat = t(`projects.${project.categoryKey}`);
            const projDesc = t(`projects.${project.descKey}`);
            return (
              <ScrollAnimation key={project.titleKey} delay={i * 0.03} variant="scale" className="break-inside-avoid">
                <div
                  onClick={() => setSelectedImage({ src: project.image, alt: projTitle })}
                  className="relative group overflow-hidden rounded-2xl cursor-pointer bg-surface shadow-sm hover:shadow-lg transition-shadow duration-300 border border-surface-container-high"
                >
                  {/* Image */}
                  <div className="relative w-full h-[320px] sm:h-[400px]">
                    <Image
                      src={project.image}
                      alt={projTitle}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Hover Info Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/95 via-brand-deep/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-550 flex flex-col justify-end p-6">
                      <span className="text-gold-accent font-bold text-[10px] uppercase tracking-widest bg-brand-deep px-2.5 py-1 rounded-md w-fit mb-2">
                        {project.type} • {projCat}
                      </span>
                      <h3 className="text-white font-display text-lg font-black leading-snug">
                        {projTitle}
                      </h3>
                      <p className="text-white/80 text-xs sm:text-sm mt-1 leading-normal font-sans">
                        {projDesc}
                      </p>
                      <span className="text-gold-accent text-xs font-bold mt-4 flex items-center gap-1">
                        {t("viewDetail")} →
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            );
          })}
        </div>
      </div>

      {/* Lightbox Component */}
      <Lightbox
        isOpen={selectedImage !== null}
        imageSrc={selectedImage?.src || ""}
        imageAlt={selectedImage?.alt || ""}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
}
