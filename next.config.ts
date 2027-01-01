import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Baru halaman studio yang tersedia dalam bahasa asing; /en dan lainnya diarahkan ke sana.
  async redirects() {
    return [{ source: "/:lang(en|es|fr|de|ja|zh|ar)", destination: "/:lang/studio", permanent: false }];
  },
  images: {
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        // CSS Module (*.module.css) dikecualikan agar tetap diproses sebagai module,
        // bukan CSS global; Tailwind hanya perlu memproses globals.css.
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
