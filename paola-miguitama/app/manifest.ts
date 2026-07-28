import type { MetadataRoute } from "next";
import { site } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Paola Miguitama",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F4",
    theme_color: "#21483F",
    icons: [],
  };
}
