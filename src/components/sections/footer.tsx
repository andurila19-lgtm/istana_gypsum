"use client";

import { Phone, Mail, Clock, MapPin, Globe, Share2 } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Logo from "@/components/ui/logo";

export default function Footer() {
  const t = useTranslations("Footer");
  const tContact = useTranslations("Contact");

  return (
    <footer className="bg-inverse-surface text-white py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        
        {/* Column 1: Tentang */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 overflow-hidden rounded-lg shrink-0 border border-white/10 shadow-md">
              <Image
                alt="Istana Gypsum Logo"
                src="/logo.jpg"
                fill
                sizes="48px"
                className="object-cover scale-[1.28] origin-top"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-base font-black uppercase tracking-wider leading-none">Istana Gypsum</span>
              <span className="text-[9px] font-bold text-white/55 tracking-widest mt-1 uppercase">{t("plafon")}</span>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            {t("desc")}
          </p>
          <div className="flex gap-4">
            <a
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
              href="#"
              aria-label="Website"
            >
              <Globe className="w-4 h-4 text-white" />
            </a>
            <a
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
              href="mailto:hello@istanagypsum.com"
              aria-label="Email"
            >
              <Mail className="w-4 h-4 text-white" />
            </a>
            <a
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
              href="#"
              aria-label="Share"
            >
              <Share2 className="w-4 h-4 text-white" />
            </a>
          </div>
        </div>

        {/* Column 2: Layanan */}
        <div>
          <h4 className="font-display font-bold text-lg mb-6 text-gold-accent uppercase tracking-wider">{t("services")}</h4>
          <ul className="space-y-4 text-white/60 text-sm font-sans">
            <li>
              <a className="hover:text-gold-accent transition-colors duration-300" href="#layanan">
                {tContact("services.s1")}
              </a>
            </li>
            <li>
              <a className="hover:text-gold-accent transition-colors duration-300" href="#layanan">
                {tContact("services.s2")}
              </a>
            </li>
            <li>
              <a className="hover:text-gold-accent transition-colors duration-300" href="#layanan">
                {tContact("services.s3")}
              </a>
            </li>
            <li>
              <a className="hover:text-gold-accent transition-colors duration-300" href="#layanan">
                {tContact("services.s4")}
              </a>
            </li>
            <li>
              <a className="hover:text-gold-accent transition-colors duration-300" href="#layanan">
                {tContact("services.s5")}
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Area Layanan */}
        <div>
          <h4 className="font-display font-bold text-lg mb-6 text-gold-accent uppercase tracking-wider">{t("area")}</h4>
          <ul className="space-y-4 text-white/60 text-sm font-sans">
            <li className="flex items-center gap-2">
              <span className="text-gold-accent">•</span> Madiun (Kota &amp; Kabupaten)
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold-accent">•</span> Ponorogo
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold-accent">•</span> Magetan
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold-accent">•</span> Ngawi
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold-accent">•</span> Nganjuk
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold-accent">•</span> Kediri
            </li>
          </ul>
        </div>

        {/* Column 4: Kontak & Jam */}
        <div className="space-y-6">
          <h4 className="font-display font-bold text-lg text-gold-accent uppercase tracking-wider">{t("contact")}</h4>
          <ul className="space-y-4 text-white/60 text-sm font-sans">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold-accent shrink-0 mt-0.5" />
              <span>{tContact("address")}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gold-accent shrink-0" />
              <a href="https://wa.me/6281234567890" className="hover:text-gold-accent transition-colors">
                +62 812-3456-7890 ({tContact("phone")})
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gold-accent shrink-0" />
              <a href="mailto:hello@istanagypsum.com" className="hover:text-gold-accent transition-colors">
                hello@istanagypsum.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-gold-accent shrink-0" />
              <span>{tContact("hours")}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom copyright */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mt-16 pt-8 border-t border-white/10 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white/40 text-xs sm:text-sm font-sans">
          &copy; {new Date().getFullYear()} {t("copyright")}
        </p>
        <p className="text-white/30 text-xs font-sans">
          {t("tagline")}
        </p>
      </div>
    </footer>
  );
}
