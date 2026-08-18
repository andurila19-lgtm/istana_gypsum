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

import { useCmsData } from "@/lib/cms-store";

export default function Portfolio({ limit }: { limit?: number }) {
  const t = useTranslations("Portfolio");
  const { data: cmsData } = useCmsData();
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const categories = [
    { label: t("categories.all"), value: "Semua" },
    { label: t("categories.home"), value: "Rumah" },
    { label: t("categories.office"), value: "Kantor" },
    { label: t("categories.cafe"), value: "Cafe" },
    { label: t("categories.mosque"), value: "Masjid" },
    { label: t("categories.hotel"), value: "Hotel" },
  ];

  const currentProjects = cmsData.projects && cmsData.projects.length > 0 ? cmsData.projects : projects;

  const filteredProjects = (
    activeCategory === "Semua"
      ? currentProjects
      : currentProjects.filter((project) => project.type === activeCategory)
  ).slice(0, limit || currentProjects.length);

  return (
    <section id="portofolio" className="py-12 sm:py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-12 md:mb-16 gap-4 sm:gap-8">
          <div className="max-w-2xl">
            <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-2 sm:mb-4 uppercase">
              {t("badge")}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-primary leading-tight">
              {t("title")}
            </h2>
          </div>

          {/* Categories Tab Navigation */}
          <div className="flex flex-wrap gap-2 sm:gap-2.5 overflow-x-auto pb-1 scrollbar-hide w-full md:w-auto">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setActiveCategory(category.value)}
                className={`px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 ${activeCategory === category.value
                    ? "bg-primary text-white shadow-md shadow-primary/25 scale-105"
                    : "bg-surface-container-high text-on-surface-variant hover:bg-primary/10 hover:text-primary"
                  }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Grid Gallery (2 cols mobile, 3 cols tablet, 4 cols desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {filteredProjects.map((project, i) => {
            const projTitle = (project as any).title || ((project as any).titleKey ? t(`projects.${(project as any).titleKey}`) : "Proyek Plafon Gypsum");
            const projCat = (project as any).category || ((project as any).categoryKey ? t(`projects.${(project as any).categoryKey}`) : "Interior Plafon");
            const projDesc = (project as any).desc || ((project as any).descKey ? t(`projects.${(project as any).descKey}`) : "");
            const keyId = (project as any).id || (project as any).titleKey || i;
            return (
              <ScrollAnimation key={keyId} delay={i * 0.02} variant="scale">
                <div
                  onClick={() => setSelectedImage({ src: project.image, alt: projTitle })}
                  className="relative group overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer bg-surface shadow-xs hover:shadow-lg transition-all duration-300 border border-surface-container-high h-full flex flex-col"
                >
                  {/* Image */}
                  <div className="relative w-full h-[180px] sm:h-[260px] md:h-[300px]">
                    <Image
                      src={project.image}
                      alt={projTitle}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Info Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/95 via-brand-deep/50 to-transparent p-2.5 sm:p-5 flex flex-col justify-end">
                      <span className="text-gold-accent font-bold text-[8px] sm:text-[10px] uppercase tracking-widest bg-brand-deep/90 px-1.5 py-0.5 rounded-md w-fit mb-1 border border-gold-accent/30">
                        {project.type}
                      </span>
                      <h3 className="text-white font-display text-xs sm:text-base font-bold leading-snug truncate">
                        {projTitle}
                      </h3>
                      <p className="text-white/80 text-[10px] sm:text-xs mt-0.5 leading-snug font-sans line-clamp-2 hidden sm:block">
                        {projDesc}
                      </p>
                      <span className="text-gold-accent text-[9px] sm:text-xs font-bold mt-1 sm:mt-2 flex items-center gap-0.5">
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
