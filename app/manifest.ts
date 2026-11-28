import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Spirit — Agentic Artisan Marketplace",
    short_name: "Spirit",
    description:
      "Every craft with its maker, its story and a fair price. Offline-first Celine Khata & 5 AI agents for India's artisans.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0F17",
    theme_color: "#E8A33D",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any"
      }
    ]
  };
}

