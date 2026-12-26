import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wildan Silki | Software Engineer & Web3 Specialist",
    short_name: "Wildan Silki",
    description:
      "Official portfolio of Wildan Silki Sawabiqil Abroor - Professional Software Engineer & Web3 Specialist.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f5f1",
    theme_color: "#f4f5f1",
    icons: [
      {
        src: "/logo/ws-monogram.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
    ],
  };
}
