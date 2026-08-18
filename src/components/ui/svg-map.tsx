"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

interface CityData {
  id: string;
  name: string;
  x: number;
  y: number;
  projectsCount: number;
  status: string;
}

const cities: CityData[] = [
  { id: "madiun", name: "Madiun (Pusat)", x: 45, y: 35, projectsCount: 180, status: "Aktif / Kantor Pusat" },
  { id: "ponorogo", name: "Ponorogo", x: 42, y: 65, projectsCount: 120, status: "Aktif / Area Layanan Utama" },
  { id: "magetan", name: "Magetan", x: 20, y: 30, projectsCount: 85, status: "Aktif / Area Layanan Utama" },
  { id: "ngawi", name: "Ngawi", x: 25, y: 15, projectsCount: 95, status: "Aktif / Area Layanan Utama" },
  { id: "nganjuk", name: "Nganjuk", x: 70, y: 40, projectsCount: 75, status: "Aktif" },
  { id: "kediri", name: "Kediri", x: 80, y: 60, projectsCount: 110, status: "Aktif / Area Layanan Utama" },
];

export default function SvgMap() {
  const t = useTranslations("Coverage");
  const [hoveredCity, setHoveredCity] = useState<CityData | null>(null);

  return (
    <div className="relative w-full max-w-2xl mx-auto bg-gray-900 border border-gray-800 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(22,163,74,0.15),rgba(255,255,255,0))]" />
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative z-10 flex flex-col h-full justify-between min-h-[400px]">
        {/* Map Header */}
        <div className="mb-4">
          <h4 className="text-white text-lg font-bold font-[var(--font-display)] flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary animate-pulse" />
            {t("mapTitle")}
          </h4>
          <p className="text-gray-400 text-xs mt-1">{t("mapSub")}</p>
        </div>

        {/* Map Visualization */}
        <div className="relative w-full h-[280px] bg-gray-950/50 rounded-2xl border border-gray-800/80 my-4 flex items-center justify-center">
          {/* Decorative Java East Silhouette */}
          <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M 5,20 C 15,18 25,12 35,15 C 45,18 55,25 65,30 C 75,35 85,28 95,35 C 98,45 92,60 85,70 C 75,80 60,75 50,85 C 40,88 20,95 10,80 C 5,70 12,50 5,20 Z"
              fill="none"
              stroke="#16A34A"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>

          {/* Interactive Cities / Hotspots */}
          {cities.map((city) => (
            <div
              key={city.id}
              className="absolute group cursor-pointer"
              style={{ left: `${city.x}%`, top: `${city.y}%` }}
              onMouseEnter={() => setHoveredCity(city)}
              onMouseLeave={() => setHoveredCity(null)}
              onClick={() => setHoveredCity(city)}
            >
              {/* Outer pulse */}
              <div className="absolute -inset-2.5 bg-primary/30 rounded-full blur-sm scale-75 group-hover:scale-125 opacity-0 group-hover:opacity-100 transition-all duration-300 animate-ping" />
              {/* Inner glowing badge */}
              <div className="w-4 h-4 rounded-full bg-primary border-2 border-white shadow-[0_0_8px_#16A34A] relative z-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-125">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>

              {/* City Label */}
              <span className="absolute left-5 top-1/2 -translate-y-1/2 bg-gray-900/90 text-white font-bold text-[10px] sm:text-xs px-2.5 py-1 rounded-md border border-gray-800 shadow-md whitespace-nowrap opacity-60 group-hover:opacity-100 group-hover:border-primary transition-all duration-300">
                {city.name}
              </span>
            </div>
          ))}
        </div>

        {/* Hover Information Display */}
        <div className="min-h-[80px] bg-gray-950/60 rounded-xl border border-gray-800/80 p-4 transition-all duration-300 flex flex-col justify-center">
          {hoveredCity ? (
            <div>
              <div className="flex justify-between items-center">
                <span className="text-white font-bold text-sm">{hoveredCity.name}</span>
                <span className="text-primary text-[10px] font-bold uppercase tracking-wider">{hoveredCity.status}</span>
              </div>
              <p className="text-gray-400 text-xs mt-1.5">
                {t("mapDesc", { count: hoveredCity.projectsCount })}
              </p>
            </div>
          ) : (
            <p className="text-gray-400 text-xs text-center italic">
              {t("mapHover")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
