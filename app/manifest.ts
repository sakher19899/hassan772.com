import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ورشة متنقلة لصيانة السيارات - شمال الرياض",
    short_name: "ورشة متنقلة",
    description: "ورشة متنقلة متخصصة في صيانة وإصلاح جميع أنواع السيارات في شمال الرياض",
    start_url: "/",
    display: "standalone",
    background_color: "#1e293b",
    theme_color: "#1e293b",
    orientation: "portrait",
    scope: "/",
    lang: "ar",
    dir: "rtl",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    categories: ["automotive", "business", "utilities"],
    shortcuts: [
      {
        name: "اتصل الآن",
        short_name: "اتصل",
        description: "اتصل بنا مباشرة للحصول على خدمة فورية",
        url: "tel:0552776715",
        icons: [{ src: "/phone-icon.png", sizes: "96x96" }],
      },
      {
        name: "واتساب",
        short_name: "واتساب",
        description: "تواصل معنا عبر الواتساب",
        url: "https://wa.me/966552776715",
        icons: [{ src: "/whatsapp-icon.png", sizes: "96x96" }],
      },
      {
        name: "خدماتنا",
        short_name: "خدمات",
        description: "تصفح جميع خدماتنا المتاحة",
        url: "/services",
        icons: [{ src: "/services-icon.png", sizes: "96x96" }],
      },
    ],
  }
}
