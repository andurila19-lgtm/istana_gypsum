import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match only internationalized pathnames
  matcher: [
    // Match all pathnames except for
    // - API routes
    // - Internal paths (_next, _vercel)
    // - Assets (.*\..*)
    "/((?!api|_next|_vercel|.*\\..*).*)",
    // Match root path
    "/"
  ]
};
