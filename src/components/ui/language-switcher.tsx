"use client";

import { usePathname, useRouter } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { useTransition } from "react";

interface LanguageSwitcherProps {
  scrolled?: boolean;
  mobile?: boolean;
}

export default function LanguageSwitcher({
  scrolled = false,
  mobile = false,
}: LanguageSwitcherProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();

  const handleLanguageChange = (nextLocale: "id" | "en") => {
    if (nextLocale === currentLocale) return;

    startTransition(() => {
      // Switches the locale and updates page content instantly
      router.replace(pathname, { locale: nextLocale });
    });
  };

  const getContainerStyles = () => {
    if (mobile) {
      return "flex items-center bg-surface-container-low p-1.5 rounded-full border border-surface-container-high w-full justify-between mt-3";
    }
    return `flex items-center p-1 rounded-full border shadow-xs transition-all duration-300 ${
      scrolled
        ? "bg-gray-100 border-gray-200"
        : "bg-white/10 border-white/10 backdrop-blur-md"
    }`;
  };

  const getButtonStyles = (isActive: boolean) => {
    const base = "px-4 py-2 text-xs font-bold rounded-full transition-all duration-250 uppercase flex items-center gap-1.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-accent/40 select-none";
    if (isActive) {
      return `${base} bg-brand-deep text-white shadow-md`;
    }
    
    // Inactive states
    if (mobile) {
      return `${base} bg-transparent text-secondary hover:text-primary`;
    }
    return `${base} bg-transparent ${
      scrolled
        ? "text-secondary hover:text-primary"
        : "text-white/80 hover:text-white"
    }`;
  };

  return (
    <div
      className={getContainerStyles()}
      aria-label="Language Selector"
      role="group"
    >
      {/* Indonesian ID Button */}
      <button
        onClick={() => handleLanguageChange("id")}
        className={getButtonStyles(currentLocale === "id")}
        disabled={isPending}
        aria-label="Bahasa Indonesia"
        aria-current={currentLocale === "id" ? "true" : "false"}
      >
        <span>🇮🇩</span>
        <span>ID</span>
      </button>

      {/* English EN Button */}
      <button
        onClick={() => handleLanguageChange("en")}
        className={getButtonStyles(currentLocale === "en")}
        disabled={isPending}
        aria-label="English Language"
        aria-current={currentLocale === "en" ? "true" : "false"}
      >
        <span>🇬🇧</span>
        <span>EN</span>
      </button>
    </div>
  );
}
