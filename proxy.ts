import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Locale negotiation + prefix routing for every page request.
export default createIntlMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, and static files.
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
