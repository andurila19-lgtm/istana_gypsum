"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

export default function Navbar() {
  const t = useTranslations("Navbar");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Beranda", href: "/" },
    { label: "Layanan", href: "/layanan" },
    { label: "Portfolio", href: "/portofolio" },
    { label: "Tentang", href: "/tentang-kami" },
    { label: "Kontak", href: "/kontak" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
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

  // Check if link is active
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname === "/id";
    }
    return pathname.includes(href);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 h-18 sm:h-20 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-primary shadow-xl border-b border-brand-deep/30"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 h-full flex items-center justify-between gap-4">
          {/* Logo and Name */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          >
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 overflow-hidden rounded-lg shrink-0 border border-white/20 shadow-md">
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
                className="font-display text-sm sm:text-base md:text-lg font-black tracking-wider uppercase leading-none text-white transition-colors duration-300"
              >
                Istana Gypsum
              </span>
              <span
                className={`text-[8px] sm:text-[9px] font-bold tracking-widest mt-0.5 sm:mt-1 uppercase ${
                  scrolled || mobileOpen ? "text-white/80" : "text-white/60"
                }`}
              >
                {t("slogan")}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold tracking-wide transition-all duration-300 relative py-1 ${
                    active
                      ? "text-gold-accent font-bold"
                      : scrolled
                      ? "text-white/90 hover:text-gold-accent"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-accent rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button (Desktop) */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href="https://wa.me/6281234567890?text=Halo%20Istana%20Gypsum%2C%20saya%20ingin%20minta%20penawaran%20harga."
              target="_blank"
              rel="noopener noreferrer"
              className={`font-semibold text-xs px-6 py-3 rounded-xl hover:scale-105 hover:shadow-md transition-all duration-300 uppercase tracking-wider ${
                scrolled || mobileOpen
                  ? "bg-gold-accent hover:bg-yellow-400 text-gray-950 font-extrabold"
                  : "bg-primary-container text-on-primary-container"
              }`}
            >
              {t("cta")}
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl transition-colors text-white hover:bg-white/10 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Panel & Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-xs"
            />

            {/* Slide Down Menu Drawer */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="lg:hidden fixed top-18 sm:top-20 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-2xl overflow-y-auto max-h-[calc(100vh-72px)] rounded-b-3xl"
            >
              <nav className="p-4 sm:p-6 space-y-1.5">
                {navLinks.map((link, i) => {
                  const active = isActive(link.href);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => {
                          setMobileOpen(false);
                          document.body.style.overflow = "";
                        }}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-colors ${
                          active
                            ? "bg-primary text-white"
                            : "text-gray-800 hover:text-primary hover:bg-primary/5 active:bg-primary/10"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronRight className={`w-4 h-4 ${active ? "text-white" : "text-gray-400"}`} />
                      </Link>
                    </motion.div>
                  );
                })}

                {/* Mobile WhatsApp Action */}
                <div className="pt-3 border-t border-gray-100">
                  <a
                    href="https://wa.me/6281234567890?text=Halo%20Istana%20Gypsum%2C%20saya%20ingin%20konsultasi%20mengenai%20proyek%20plafon%2Finterior."
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setMobileOpen(false);
                      document.body.style.overflow = "";
                    }}
                    className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold uppercase tracking-wider text-xs shadow-md active:scale-98 transition-transform"
                  >
                    <MessageCircle className="w-4 h-4 fill-white text-green-600" />
                    Konsultasi WhatsApp
                  </a>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

