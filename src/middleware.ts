import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Esclude API, file interni di Next e file con estensione (immagini, ecc.).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
