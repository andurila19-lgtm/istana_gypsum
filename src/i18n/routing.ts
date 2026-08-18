import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  // A list of all locales that are supported (Indonesia target only)
  locales: ["id"],
  
  // Used when no locale matches
  defaultLocale: "id",
  
  // Prefixless default locale routing
  localePrefix: "as-needed"
});

// Lightweight wrappers around Next.js' navigation APIs
// that will automatically consider the routing config
export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);
