"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "@/components/ui/language-switcher";
import Logo from "@/components/ui/logo";

export default function Navbar() {
  const t = useTranslations("Navbar");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t("beranda"), href: "#beranda" },
    { label: t("tentang"), href: "#tentang" },
    { label: t("layanan"), href: "#layanan" },
    { label: t("portofolio"), href: "#portofolio" },
    { label: t("faq"), href: "#faq" },
    { label: t("kontak"), href: "#kontak" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 ${
        scrolled
          ? "glass shadow-sm border-b border-white/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between gap-4">
        {/* Logo and Name */}
        <a href="#beranda" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-12 h-12 overflow-hidden rounded-lg shrink-0 border border-white/10 shadow-md">
            <Image
              alt="Istana Gypsum Logo"
              src="/logo.jpg"
              fill
              sizes="48px"
              className="object-cover scale-[1.28] origin-top"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-display text-base md:text-lg font-black tracking-wider uppercase leading-none transition-colors duration-300 ${
                scrolled ? "text-primary" : "text-white"
              }`}
            >
              Istana Gypsum
            </span>
            <span className={`text-[9px] font-bold tracking-widest mt-1 uppercase ${
              scrolled ? "text-secondary" : "text-white/60"
            }`}>
              {t("slogan")}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold tracking-wide transition-colors duration-300 hover:text-primary ${
                scrolled ? "text-secondary" : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button & Language Switcher (Desktop) */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <LanguageSwitcher scrolled={scrolled} />
          <a
            href="https://wa.me/6281234567890?text=Halo%20Istana%20Gypsum"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-container text-on-primary-container font-semibold text-xs px-6 py-3 rounded-xl hover:scale-105 hover:shadow-md transition-all duration-300 uppercase tracking-wider"
          >
            {t("cta")}
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-xl transition-colors ${
            scrolled ? "text-on-background hover:bg-gray-150" : "text-white hover:bg-white/10"
          }`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
          >
            <nav className="px-6 py-4 space-y-2">
              {/* Language Switcher in Mobile menu top */}
              <div className="px-4 pb-2 border-b border-gray-100">
                <LanguageSwitcher mobile />
              </div>

              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="block px-4 py-3 text-secondary hover:text-primary hover:bg-surface-container rounded-xl font-semibold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 mt-3 px-4 py-3 bg-primary text-white rounded-xl font-bold uppercase tracking-wider text-xs"
              >
                <Phone className="w-4 h-4" />
                Contact WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
