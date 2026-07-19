"use client";

import { useState, FormEvent } from "react";
import ScrollAnimation from "@/components/ui/scroll-animation";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import CustomSelect from "@/components/ui/custom-select";

export default function BusinessInquiry() {
  const t = useTranslations("Contact");
  const [selectedService, setSelectedService] = useState("Pemasangan Plafon Gypsum");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const selectOptions = [
    { value: "Pemasangan Plafon Gypsum", label: t("services.s1") },
    { value: "Pemasangan Plafon PVC", label: t("services.s2") },
    { value: "Pembuatan Partisi Dinding", label: t("services.s3") },
    { value: "Pemasangan Ornamen GRC", label: t("services.s4") },
    { value: "Renovasi Interior Lengkap", label: t("services.s5") },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  return (
    <section id="kontak" className="py-20 md:py-28 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <ScrollAnimation className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-4 uppercase">
            {t("badge")}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-primary leading-tight">
            {t("title")}
          </h2>
          <p className="text-on-surface-variant font-sans text-base sm:text-lg leading-relaxed">
            {t("subtitle")}
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Panel: Contacts info & Google Maps */}
          <ScrollAnimation variant="fadeLeft" className="bg-brand-deep text-white p-8 sm:p-12 rounded-2xl soft-shadow relative overflow-hidden flex flex-col justify-between space-y-8">
            <div className="relative z-10 space-y-8">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                {t("panelTitle")}
              </h3>
              
              <div className="space-y-6">
                {/* Alamat */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gold-accent font-bold">{t("addressTitle")}</p>
                    <p className="font-sans text-sm sm:text-base leading-relaxed mt-1">
                      {t("address")}
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gold-accent font-bold">{t("phone")}</p>
                    <a href="https://wa.me/6281234567890" className="font-bold text-base hover:text-gold-accent transition-colors">
                      +62 812-3456-7890
                    </a>
                  </div>
                </div>
                
                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gold-accent font-bold">{t("email")}</p>
                    <a href="mailto:hello@istanagypsum.com" className="font-bold text-base hover:text-gold-accent transition-colors">
                      hello@istanagypsum.com
                    </a>
                  </div>
                </div>
                
                {/* Jam Operasional */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gold-accent font-bold">{t("hoursTitle")}</p>
                    <p className="font-bold text-base">{t("hours")}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="relative z-10 w-full h-[220px] rounded-xl overflow-hidden shadow-inner border border-white/10 mt-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126487.69747192372!2d111.45892576135084!3d-7.864698579979929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e790f84577884d5%3A0xe510166d12adcfb4!2sPonorogo%2C%20Kabupaten%20Ponorogo%2C%20Jawa%20Timur!5e0!3m2!1sid!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Lokasi Istana Gypsum"
              />
            </div>
            
            {/* Decorative Gold background bubble */}
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gold-accent opacity-10 rounded-full blur-3xl" />
          </ScrollAnimation>

          {/* Right Panel: Form */}
          <ScrollAnimation variant="fadeRight" className="bg-surface-container-lowest p-8 sm:p-12 rounded-2xl soft-shadow border border-surface-container-high">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-primary mb-8 leading-tight">
              {t("formTitle")}
            </h3>
            
            {formSubmitted ? (
              <div className="p-6 bg-primary-container/20 border border-primary/20 text-primary rounded-2xl text-center space-y-3">
                <p className="font-bold text-lg">{t("successTitle")}</p>
                <p className="text-sm">{t("successDesc")}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                      {t("name")}
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-surface-container-low border border-transparent rounded-xl focus:ring-2 focus:ring-gold-accent focus:border-transparent py-4 px-4 text-gray-800 text-sm focus:outline-none transition-all"
                      placeholder={t("placeholderName")}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                      {t("phoneLabel")}
                    </label>
                    <input
                      required
                      type="tel"
                      className="w-full bg-surface-container-low border border-transparent rounded-xl focus:ring-2 focus:ring-gold-accent focus:border-transparent py-4 px-4 text-gray-800 text-sm focus:outline-none transition-all"
                      placeholder={t("placeholderPhone")}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                    {t("serviceLabel")}
                  </label>
                  
                  {/* Premium custom Select component replacing the basic HTML select */}
                  <CustomSelect
                    options={selectOptions}
                    value={selectedService}
                    onChange={(val) => setSelectedService(val)}
                    placeholder={t("serviceLabel")}
                    ariaLabel="Dropdown Pilih Layanan"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                    {t("message")}
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-surface-container-low border border-transparent rounded-xl focus:ring-2 focus:ring-gold-accent focus:border-transparent py-4 px-4 text-gray-800 text-sm focus:outline-none transition-all"
                    placeholder={t("placeholderMsg")}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-white font-display font-bold py-3.5 md:py-5 rounded-xl md:rounded-2xl hover:bg-brand-deep shadow-xl transition-all duration-300 uppercase tracking-wider text-xs md:text-sm"
                >
                  {t("submit")}
                </button>
              </form>
            )}
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
