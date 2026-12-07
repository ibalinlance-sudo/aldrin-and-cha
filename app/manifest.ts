import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";

// "Add to Home Screen": the couple's name and the C&N monogram icon, in the site’s cream and gold.
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const w = await getContent();
  const couple = `${w.bride} & ${w.groom}`;
  return {
    name: `${couple} · Wedding`,
    short_name: couple,
    description: w.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fdf8f1",
    theme_color: "#b38b3e",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
