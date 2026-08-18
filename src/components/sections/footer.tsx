"use client";

import { Phone, Mail, Clock, MapPin, Globe, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");
  const tContact = useTranslations("Contact");

  return (
    <footer className="bg-inverse-surface text-white pt-10 pb-24 sm:pt-16 sm:pb-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8 lg:gap-8">
        
        {/* Column 1: Tentang */}
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 overflow-hidden rounded-lg shrink-0 border border-white/10 shadow-md">
              <Image
                alt="Istana Gypsum Logo"
                src="/logo.jpg"
                fill
                sizes="40px"
                className="object-cover scale-[1.28] origin-top"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xs sm:text-sm md:text-base font-black uppercase tracking-wider leading-none">
                Istana Gypsum
              </span>
              <span className="text-[7px] sm:text-[8px] font-bold text-white/55 tracking-widest mt-0.5 uppercase">
                {t("plafon")}
              </span>
            </div>
          </div>

          <p className="text-white/60 text-[10px] sm:text-xs leading-relaxed line-clamp-3 sm:line-clamp-none">
            {t("desc")}
          </p>

          <div className="flex gap-2 sm:gap-3 pt-1">
            <a
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
              href="#"
              aria-label="Website"
            >
              <Globe className="w-3.5 h-3.5 text-white" />
            </a>
            <a
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
              href="mailto:hello@istanagypsum.com"
              aria-label="Email"
            >
              <Mail className="w-3.5 h-3.5 text-white" />
            </a>
            <a
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
              href="#"
              aria-label="Share"
            >
              <Share2 className="w-3.5 h-3.5 text-white" />
            </a>
          </div>
        </div>

        {/* Column 2: Navigasi & Layanan */}
        <div>
          <h4 className="font-display font-bold text-xs sm:text-sm md:text-base mb-2.5 sm:mb-4 text-gold-accent uppercase tracking-wider">
            Halaman &amp; Layanan
          </h4>
          <ul className="space-y-1.5 sm:space-y-2.5 text-white/70 text-[10px] sm:text-xs font-sans">
            <li>
              <Link className="hover:text-gold-accent transition-colors duration-200" href="/tentang-kami">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link className="hover:text-gold-accent transition-colors duration-200" href="/layanan">
                Layanan &amp; Material
              </Link>
            </li>
            <li>
              <Link className="hover:text-gold-accent transition-colors duration-200" href="/kalkulator-biaya">
                Kalkulator Estimasi
              </Link>
            </li>
            <li>
              <Link className="hover:text-gold-accent transition-colors duration-200" href="/portofolio">
                Portofolio Proyek
              </Link>
            </li>
            <li>
              <Link className="hover:text-gold-accent transition-colors duration-200" href="/kemitraan">
                Kemitraan Kontraktor
              </Link>
            </li>
            <li>
              <Link className="hover:text-gold-accent transition-colors duration-200" href="/kontak">
                Kontak &amp; Survei
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Area Layanan */}
        <div>
          <h4 className="font-display font-bold text-xs sm:text-sm md:text-base mb-2.5 sm:mb-4 text-gold-accent uppercase tracking-wider">
            {t("area")}
          </h4>
          <ul className="space-y-1.5 sm:space-y-2 text-white/60 text-[10px] sm:text-xs font-sans">
            <li className="flex items-center gap-1.5">
              <span className="text-gold-accent text-xs">•</span> Madiun (Kota/Kab)
            </li>
            <li className="flex items-center gap-1.5">
              <span className="text-gold-accent text-xs">•</span> Ponorogo
            </li>
            <li className="flex items-center gap-1.5">
              <span className="text-gold-accent text-xs">•</span> Magetan
            </li>
            <li className="flex items-center gap-1.5">
              <span className="text-gold-accent text-xs">•</span> Ngawi
            </li>
            <li className="flex items-center gap-1.5">
              <span className="text-gold-accent text-xs">•</span> Nganjuk
            </li>
            <li className="flex items-center gap-1.5">
              <span className="text-gold-accent text-xs">•</span> Kediri
            </li>
          </ul>
        </div>

        {/* Column 4: Kontak & Jam */}
        <div className="space-y-2 sm:space-y-3">
          <h4 className="font-display font-bold text-xs sm:text-sm md:text-base mb-2.5 sm:mb-4 text-gold-accent uppercase tracking-wider">
            {t("contact")}
          </h4>
          <ul className="space-y-2 sm:space-y-3 text-white/60 text-[10px] sm:text-xs font-sans">
            <li className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-gold-accent shrink-0 mt-0.5" />
              <span className="leading-snug">{tContact("address")}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-gold-accent shrink-0" />
              <a href="https://wa.me/6281234567890" className="hover:text-gold-accent transition-colors font-medium">
                +62 812-3456-7890 (WA)
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-gold-accent shrink-0" />
              <a href="mailto:hello@istanagypsum.com" className="hover:text-gold-accent transition-colors truncate">
                hello@istanagypsum.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-gold-accent shrink-0" />
              <span>Senin - Sabtu: 08:00 - 17:00</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8 sm:mt-12 pt-4 sm:pt-6 border-t border-white/10 text-center flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4">
        <p className="text-white/40 text-[9px] sm:text-xs font-sans">
          &copy; {new Date().getFullYear()} {t("copyright")}
        </p>
        <div className="flex items-center gap-3">
          <p className="text-white/30 text-[9px] sm:text-xs font-sans">
            {t("tagline")}
          </p>
          <span className="text-white/20 text-xs hidden sm:inline">•</span>
          <Link
            href="/admin"
            className="text-white/40 hover:text-gold-accent text-[9px] sm:text-xs transition-colors"
          >
            Portal Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
