import type React from "react"
import type { Metadata } from "next"
import { Cairo } from "next/font/google"
import "./globals.css"

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://hassan772.com"),
  title: {
    default: "ورشة متنقلة لصيانة السيارات - شمال الرياض | خدمة على مدار الساعة 24/7",
    template: "%s | ورشة متنقلة لصيانة السيارات - شمال الرياض",
  },
  description:
    "ورشة متنقلة متخصصة في صيانة وإصلاح جميع أنواع السيارات الألمانية والأوروبية والأمريكية واليابانية والكورية في شمال الرياض. خدمة سريعة ومحترفة على مدار الساعة 24/7. اتصل الآن: 0552776715",
  keywords: [
    "ورشة متنقلة",
    "صيانة السيارات",
    "شمال الرياض",
    "صيانة السيارات الألمانية",
    "صيانة مرسيدس",
    "صيانة BMW",
    "صيانة أودي",
    "صيانة السيارات الأوروبية",
    "صيانة السيارات الأمريكية",
    "صيانة السيارات اليابانية",
    "صيانة تويوتا",
    "صيانة هوندا",
    "صيانة نيسان",
    "صيانة السيارات الكورية",
    "صيانة هيونداي",
    "صيانة كيا",
    "ميكانيكي متنقل",
    "إصلاح السيارات",
    "فتح أبواب السيارات",
    "خدمة طوارئ السيارات",
    "صيانة دورية",
    "إصلاح المحرك",
    "النظام الكهربائي",
    "نظام الفرامل",
    "نظام التعليق",
    "تشخيص الكمبيوتر",
    "الرياض",
    "السعودية",
    "24/7",
    "خدمة على مدار الساعة",
  ],
  authors: [{ name: "ورشة متنقلة لصيانة السيارات", url: "https://mobile-car-service-riyadh.com" }],
  creator: "ورشة متنقلة لصيانة السيارات",
  publisher: "ورشة متنقلة لصيانة السيارات",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "https://hassan772.com",
    siteName: "ورشة متنقلة لصيانة السيارات - شمال الرياض",
    title: "ورشة متنقلة لصيانة السيارات - شمال الرياض | خدمة 24/7",
    description:
      "ورشة متنقلة متخصصة في صيانة وإصلاح جميع أنواع السيارات في شمال الرياض. خدمة سريعة ومحترفة على مدار الساعة. اتصل الآن: 0552776715",
    images: [
      {
        url: "https://hassan772.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ورشة متنقلة لصيانة السيارات - شمال الرياض",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ورشة متنقلة لصيانة السيارات - شمال الرياض",
    description: "ورشة متنقلة متخصصة في صيانة وإصلاح جميع أنواع السيارات في شمال الرياض. خدمة 24/7. اتصل: 0552776715",
    images: ["https://hassan772.com/twitter-image.jpg"],
  },
  alternates: {
    canonical: "https://hassan772.com",
    languages: {
      "ar-SA": "https://hassan772.com",
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
  category: "Automotive Services",
  classification: "Business",
  other: {
    "geo.region": "SA-01",
    "geo.placename": "الرياض",
    "geo.position": "24.7136;46.6753",
    ICBM: "24.7136, 46.6753",
    "business:contact_data:street_address": "شمال الرياض",
    "business:contact_data:locality": "الرياض",
    "business:contact_data:region": "الرياض",
    "business:contact_data:postal_code": "11564",
    "business:contact_data:country_name": "المملكة العربية السعودية",
    "business:contact_data:phone_number": "+966552776715",
    "business:contact_data:website": "https://hassan772.com",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes, viewport-fit=cover"
        />
        <meta name="theme-color" content="#1e293b" />
        <meta name="msapplication-TileColor" content="#1e293b" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="ورشة متنقلة" />
        <meta name="format-detection" content="telephone=yes" />
        <meta name="mobile-web-app-capable" content="yes" />

        {/* Enhanced mobile optimization */}
        <meta name="HandheldFriendly" content="true" />
        <meta name="MobileOptimized" content="width" />
        <meta name="apple-touch-fullscreen" content="yes" />

        {/* Prevent zoom on input focus */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, shrink-to-fit=no"
        />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              name: "ورشة متنقلة لصيانة السيارات",
              alternateName: "Mobile Car Service Riyadh",
              description: "ورشة متنقلة متخصصة في صيانة وإصلاح جميع أنواع السيارات في شمال الرياض",
              url: "https://hassan772.com",
              telephone: "+966552776715",
              email: "info@mobile-car-service-riyadh.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "شمال الرياض",
                addressLocality: "الرياض",
                addressRegion: "الرياض",
                postalCode: "11564",
                addressCountry: "SA",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 24.7136,
                longitude: 46.6753,
              },
              openingHours: "Mo-Su 00:00-23:59",
              priceRange: "$$",
              currenciesAccepted: "SAR",
              paymentAccepted: ["Cash", "Credit Card", "Bank Transfer"],
              areaServed: {
                "@type": "City",
                name: "الرياض",
                addressCountry: "SA",
              },
              serviceArea: {
                "@type": "GeoCircle",
                geoMidpoint: {
                  "@type": "GeoCoordinates",
                  latitude: 24.7136,
                  longitude: 46.6753,
                },
                geoRadius: "50000",
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "خدمات صيانة السيارات",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "الصيانة الدورية",
                      description: "صيانة دورية شاملة للسيارات",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "إصلاح المحرك",
                      description: "تشخيص وإصلاح مشاكل المحرك",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "فتح أبواب السيارات",
                      description: "خدمة فتح أبواب السيارات المقفلة",
                    },
                  },
                ],
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "150",
                bestRating: "5",
                worstRating: "1",
              },
              review: [
                {
                  "@type": "Review",
                  author: {
                    "@type": "Person",
                    name: "أحمد محمد",
                  },
                  reviewRating: {
                    "@type": "Rating",
                    ratingValue: "5",
                    bestRating: "5",
                  },
                  reviewBody: "خدمة ممتازة وسريعة! تم إصلاح مشكلة المحرك في سيارتي مرسيدس بكفاءة عالية.",
                },
              ],
              sameAs: ["https://wa.me/966552776715", "tel:+966552776715"],
              logo: {
                "@type": "ImageObject",
                url: "https://hassan772.com/logo.png",
                width: "300",
                height: "300",
              },
              image: {
                "@type": "ImageObject",
                url: "https://hassan772.com/og-image.jpg",
                width: "1200",
                height: "630",
              },
            }),
          }}
        />
      </head>
      <body className="font-cairo antialiased overflow-x-hidden">{children}</body>
    </html>
  )
}
