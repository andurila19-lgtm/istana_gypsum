"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import ScrollAnimation from "@/components/ui/scroll-animation";
import { Calculator, CheckCircle2, MessageCircle, Clock, ShieldCheck, Ruler, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCmsData } from "@/lib/cms-store";

export default function PriceCalculator() {
  const t = useTranslations("Calculator");
  const { data: cmsData } = useCmsData();

  const serviceOptions = cmsData.services;
  const frameOptions = cmsData.frames;
  const modelOptions = cmsData.models;

  const [selectedService, setSelectedService] = useState<string>("gypsum_premium");
  const [length, setLength] = useState<number>(4);
  const [width, setWidth] = useState<number>(5);
  const [selectedFrame, setSelectedFrame] = useState<string>("galvalum_premium");
  const [selectedModel, setSelectedModel] = useState<string>("flat");

  // Calculations
  const calculatedArea = useMemo(() => {
    const l = Math.max(1, length);
    const w = Math.max(1, width);
    return Math.round(l * w * 10) / 10;
  }, [length, width]);

  const calculationResult = useMemo(() => {
    const service = serviceOptions.find((s) => s.id === selectedService) || serviceOptions[0];
    const frame = frameOptions.find((f) => f.id === selectedFrame) || frameOptions[0];
    const model = modelOptions.find((m) => m.id === selectedModel) || modelOptions[0];

    const pricePerM2Min = service.baseMin + frame.extraPerM2 + model.extraPerM2;
    const pricePerM2Max = service.baseMax + frame.extraPerM2 + model.extraPerM2;

    const totalMin = Math.round((pricePerM2Min * calculatedArea) / 1000) * 1000;
    const totalMax = Math.round((pricePerM2Max * calculatedArea) / 1000) * 1000;

    const estimatedDays = Math.max(1, Math.ceil(calculatedArea / 18));

    return {
      serviceName: service.name,
      frameName: frame.name,
      modelName: model.name,
      pricePerM2Min,
      pricePerM2Max,
      totalMin,
      totalMax,
      estimatedDays,
    };
  }, [serviceOptions, frameOptions, modelOptions, selectedService, selectedFrame, selectedModel, calculatedArea]);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const generateWhatsAppUrl = () => {
    const targetWa = cmsData.contact?.whatsappNumber || "6281234567890";
    const waText =
      `Halo Istana Gypsum, saya sudah menghitung estimasi biaya via website:%0A%0A` +
      `📐 *Rincian Simulasi Proyek:*%0A` +
      `• *Jenis Pekerjaan:* ${encodeURIComponent(calculationResult.serviceName)}%0A` +
      `• *Ukuran Ruangan:* ${length}m × ${width}m (${calculatedArea} m²)%0A` +
      `• *Rangka:* ${encodeURIComponent(calculationResult.frameName)}%0A` +
      `• *Model:* ${encodeURIComponent(calculationResult.modelName)}%0A` +
      `• *Estimasi Biaya:* ${encodeURIComponent(formatRupiah(calculationResult.totalMin))} - ${encodeURIComponent(formatRupiah(calculationResult.totalMax))}%0A` +
      `• *Estimasi Pengerjaan:* ~${calculationResult.estimatedDays} Hari Kerja%0A%0A` +
      `Mohon konfirmasi ketersediaan jadwal survei lokasi gratis dan konsultasi lebih lanjut. Terima kasih!`;

    return `https://wa.me/${targetWa}?text=${waText}`;
  };

  return (
    <section id="kalkulator" className="py-12 sm:py-20 md:py-28 bg-surface-container-lowest border-y border-surface-container-high relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollAnimation className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 bg-primary/10 text-primary font-bold text-[11px] sm:text-xs tracking-[0.2em] rounded-full mb-3 sm:mb-4 uppercase">
            <Calculator className="w-3.5 h-3.5" />
            {t("badge")}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-primary leading-tight mb-3 sm:mb-4">
            {t("title")}
          </h2>
          <p className="text-on-surface-variant font-sans text-xs sm:text-base leading-relaxed">
            {t("subtitle")}
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          
          {/* Controls Form (Left Column: 7 cols) */}
          <ScrollAnimation variant="fadeLeft" className="lg:col-span-7 bg-surface-container-low p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-surface-container-high shadow-sm space-y-6 sm:space-y-8">
            
            {/* Step 1: Service Type */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-gray-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">1</span>
                  {t("step1")}
                </h3>
              </div>
                   <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3">
                {serviceOptions.map((opt) => {
                  const isSelected = selectedService === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedService(opt.id)}
                      className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl text-left transition-all relative border flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? "bg-white border-primary shadow-md ring-2 ring-primary/20"
                          : "bg-surface-container-lowest border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div>
                        {opt.badge && (
                          <span className={`text-[8px] sm:text-[10px] font-extrabold uppercase px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded-md inline-block mb-1.5 ${
                            isSelected ? "bg-primary text-white" : "bg-gray-150 text-gray-600"
                          }`}>
                            {opt.badge}
                          </span>
                        )}
                        <p className={`font-bold text-xs sm:text-sm leading-snug ${isSelected ? "text-primary" : "text-gray-800"}`}>
                          {opt.name}
                        </p>
                      </div>
                      <p className="text-[10px] sm:text-xs text-gray-500 mt-2 font-medium">
                        Mulai {formatRupiah(opt.baseMin)}/m²
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Dimensions */}
            <div className="space-y-4 pt-4 border-t border-surface-container-high">
              <h3 className="font-display text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">2</span>
                {t("step2")}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 bg-white p-3.5 sm:p-5 rounded-2xl border border-surface-container-high">
                {/* Length Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold uppercase text-gray-600 tracking-wider flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5 text-primary" /> {t("length")}
                    </label>
                    <span className="text-xs sm:text-sm font-black text-primary bg-primary/10 px-2.5 py-0.5 rounded-lg">
                      {length} meter
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="0.5"
                    value={length}
                    onChange={(e) => setLength(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>1 m</span>
                    <span>10 m</span>
                    <span>20 m</span>
                  </div>
                </div>

                {/* Width Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold uppercase text-gray-600 tracking-wider flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5 text-primary" /> {t("width")}
                    </label>
                    <span className="text-xs sm:text-sm font-black text-primary bg-primary/10 px-2.5 py-0.5 rounded-lg">
                      {width} meter
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="0.5"
                    value={width}
                    onChange={(e) => setWidth(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>1 m</span>
                    <span>10 m</span>
                    <span>20 m</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Frame & Design Model */}
            <div className="space-y-4 sm:space-y-6 pt-4 border-t border-surface-container-high">
              <h3 className="font-display text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">3</span>
                {t("step3")}
              </h3>

              {/* Frame selection */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-gray-600 block mb-2">
                  {t("frameType")}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  {frameOptions.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFrame(f.id)}
                      className={`p-2.5 sm:p-3 rounded-xl text-xs font-bold text-left transition-all border cursor-pointer ${
                        selectedFrame === f.id
                          ? "bg-primary text-white border-primary shadow-sm"
                          : "bg-white text-gray-700 border-gray-200 hover:border-primary/50"
                      }`}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Model Design Selection */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-gray-600 block mb-2">
                  {t("modelType")}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  {modelOptions.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedModel(m.id)}
                      className={`p-2.5 sm:p-3 rounded-xl text-xs font-bold text-left transition-all border cursor-pointer ${
                        selectedModel === m.id
                          ? "bg-primary text-white border-primary shadow-sm"
                          : "bg-white text-gray-700 border-gray-200 hover:border-primary/50"
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </ScrollAnimation>

          {/* Results Summary Card (Right Column: 5 cols) */}
          <ScrollAnimation variant="fadeRight" className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-brand-deep text-white p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-2xl relative overflow-hidden space-y-3 sm:space-y-5 border border-white/10">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 bg-gold-accent text-gray-950 text-[10px] sm:text-xs font-black rounded-full uppercase tracking-wider">
                <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                {t("freeSurveyBadge")}
              </div>

              <div>
                <h3 className="font-display text-lg sm:text-2xl font-extrabold text-white leading-tight">
                  {t("estimateResult")}
                </h3>
                <p className="text-white/70 text-[11px] sm:text-xs mt-0.5 sm:mt-1">
                  {calculationResult.serviceName}
                </p>
              </div>

              {/* Main Total Big Display */}
              <div className="bg-white/10 backdrop-blur-md p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border border-white/15 space-y-1 sm:space-y-2">
                <span className="text-[10px] sm:text-xs text-white/80 font-bold uppercase tracking-wider block">
                  {t("totalEstimate")}
                </span>
                <div className="font-display text-xl sm:text-2xl md:text-3xl font-black text-gold-accent leading-tight">
                  {formatRupiah(calculationResult.totalMin)}
                  <span className="text-sm sm:text-lg font-normal text-white/80 mx-1">-</span>
                  <span className="block sm:inline">{formatRupiah(calculationResult.totalMax)}</span>
                </div>
                <div className="text-[10px] sm:text-xs text-white/70 flex items-center justify-between pt-1.5 border-t border-white/10">
                  <span>{t("pricePerMeter")}:</span>
                  <span className="font-bold text-white">
                    {formatRupiah(calculationResult.pricePerM2Min)} - {formatRupiah(calculationResult.pricePerM2Max)}/m²
                  </span>
                </div>
              </div>

              {/* Breakdown metrics (Strictly 2 Columns on all screens) */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <div className="bg-white/5 p-2.5 sm:p-3.5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-1 text-gold-accent text-[10px] sm:text-xs font-bold mb-0.5">
                    <Ruler className="w-3.5 h-3.5" /> {t("totalArea")}
                  </div>
                  <p className="text-base sm:text-xl font-black text-white">{calculatedArea} m²</p>
                  <p className="text-[9px] sm:text-[10px] text-white/60">({length}m × {width}m)</p>
                </div>

                <div className="bg-white/5 p-2.5 sm:p-3.5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-1 text-gold-accent text-[10px] sm:text-xs font-bold mb-0.5">
                    <Clock className="w-3.5 h-3.5" /> {t("workDuration")}
                  </div>
                  <p className="text-base sm:text-xl font-black text-white">~{calculationResult.estimatedDays} {t("days")}</p>
                  <p className="text-[9px] sm:text-[10px] text-white/60">Tim Ahli Berpengalaman</p>
                </div>
              </div>

              {/* Guarantees list */}
              <div className="space-y-1.5 text-[11px] sm:text-xs text-white/85 pt-1">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-accent shrink-0" />
                  <span>Termasuk material, rangka galvalum &amp; ongkos pasang</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-accent shrink-0" />
                  <span>Garansi pemeliharaan &amp; proteksi retak 180 hari</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-accent shrink-0" />
                  <span>Gratis survei lokasi &amp; pembuatan RAB resmi</span>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="pt-2 sm:pt-4 space-y-2 sm:space-y-3">
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-display font-bold text-xs sm:text-sm py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl transition-all duration-300 shadow-xl hover:scale-105 flex items-center justify-center gap-2 text-center"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-green-500 shrink-0" />
                  {t("sendWA")}
                </a>

                <p className="text-[10px] sm:text-[11px] text-white/60 text-center leading-relaxed">
                  {t("notes")}
                </p>
              </div>

              {/* Decorative Circle */}
              <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-gold-accent/20 rounded-full blur-2xl pointer-events-none" />
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
