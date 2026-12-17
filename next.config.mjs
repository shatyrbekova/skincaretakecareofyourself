import path from "node:path";
import createNextIntlPlugin from "next-intl/plugin";

// Il plugin collega next-intl al file che carica i testi della lingua corrente.
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl({
  // Alias esplicito: "@/..." punta sempre a src/, anche se l'editor non legge tsconfig.
  webpack(config) {
    config.resolve.alias["@"] = path.resolve(process.cwd(), "src");
    return config;
  },
});
