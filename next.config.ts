import type { NextConfig } from "next";

// Site 100% estático: `npm run build` gera a pasta `out/`, que pode ir para a Vercel ou qualquer hospedagem.
const nextConfig: NextConfig = {
  output: "export",
  // Gera /stack/csharp/index.html, que o GitHub Pages serve em /stack/csharp/
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
