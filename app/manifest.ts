import type { MetadataRoute } from "next"

// F19 (plan 19.2): the web app manifest, using the brand files already in app/. Not an installable app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Thriveni Enterprise",
    short_name: "Thriveni",
    start_url: "/",
    display: "browser",
    background_color: "#EBEEE8",
    theme_color: "#EBEEE8",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  }
}
