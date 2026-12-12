import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export const metadata: Metadata = {
  title: "معرض أعمالنا - صور من خدمات صيانة السيارات المتنقلة في شمال الرياض",
  description:
    "شاهد معرض أعمالنا المتميزة في صيانة وإصلاح السيارات. صور حقيقية من خدماتنا المتنقلة في شمال الرياض لجميع أنواع السيارات الألمانية والأوروبية واليابانية والأمريكية.",
  keywords: [
    "معرض أعمال",
    "صور صيانة السيارات",
    "أعمال الورشة",
    "صيانة مرسيدس",
    "صيانة BMW",
    "صيانة أودي",
    "إصلاح المحرك",
    "تشخيص الكمبيوتر",
    "النظام الكهربائي",
    "شمال الرياض",
    "خدمة متنقلة",
  ],
  openGraph: {
    title: "معرض أعمالنا - ورشة متنقلة لصيانة السيارات",
    description: "شاهد نماذج من أعمالنا المتميزة في صيانة وإصلاح جميع أنواع السيارات في شمال الرياض.",
    url: "https://hassan772.com/gallery",
  },
  alternates: {
    canonical: "https://hassan772.com/gallery",
  },
}

const galleryItems = [
  {
    id: 1,
    title: "صيانة محرك BMW",
    description: "إصلاح شامل لمحرك BMW بأحدث التقنيات",
    category: "إصلاح المحرك",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%B5%D9%8A%D8%A7%D9%86%D8%A9_%D8%A8%D9%8A_%D8%A7%D9%85_%D8%AF%D8%A8%D9%84.png-ioPQFHLJ6QIHPbrm0CTgQGIkeWy5jv.webp",
  },
  {
    id: 2,
    title: "صيانة مرسيدس متقدمة",
    description: "خدمة صيانة متطورة لسيارات مرسيدس بنز",
    category: "الصيانة الدورية",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%B5%D9%8A%D8%A7%D9%86%D8%A9_%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3%27._.png-Inj55J7VMd8OND19oilZIZFW7Maqlg.webp",
  },
  {
    id: 3,
    title: "تشخيص كمبيوتر متقدم",
    description: "فحص شامل بأحدث أجهزة التشخيص الرقمية",
    category: "التشخيص",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D9%81%D8%AD%D8%B5_%D9%83%D9%85%D8%A8%D9%8A%D9%88%D8%AA%D8%B1_%D8%A7%D9%84%D8%B3.png-kw97C4kz1VeiKWOaNwSIO0eEjuc0N3.webp",
  },
  {
    id: 4,
    title: "إصلاح النظام الكهربائي",
    description: "حل مشاكل الكهرباء بمعدات متخصصة",
    category: "النظام الكهربائي",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A_%D8%B3%D9%8A%D8%A7%D8%B1%D8%A7%D8%AA_.png-GIGcrXY9aZK4p175jHADUEBWJjWTqi.webp",
  },
  {
    id: 5,
    title: "صيانة رنج روفر",
    description: "خدمة متخصصة لسيارات رنج روفر الفاخرة",
    category: "الصيانة المتخصصة",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%B5%D9%8A%D8%A7%D9%86%D8%A9_%D8%B1%D9%86%D8%AC_%D8%B1%D9%88%D9%81%D8%B1%27.png-q7aKkvBKjaKZ0Up3tCv5BOAbGkicw4.webp",
  },
  {
    id: 6,
    title: "خدمة متنقلة",
    description: "صيانة في موقعك بأعلى معايير الجودة",
    category: "الخدمة المتنقلة",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DALL%C2%B7E%202025-03-16%2010.42.40%20-%20A%20mobile%20auto%20repair%20service%20van%20parked%20in%20a%20residential%20area%2C%20with%20a%20mechanic%20working%20on%20a%20luxury%20car%E2%80%99s%20engine.%20The%20scene%20captures%20the%20convenience%20of-dzLLZR49vTMvNYdoGzd1yzdMO94VVC.webp",
  },
  {
    id: 7,
    title: "توضيب المحرك",
    description: "إعادة تأهيل شاملة للمحرك بقطع أصلية",
    category: "إصلاح المحرك",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%AA%D9%88%D8%B6%D9%8A%D8%A8_%D9%85%D9%83%D9%8A%D9%86%D8%A9%27._T.png-eiCIbB7LkzJbZl7ba6fYGBy8Q97TzD.webp",
  },
  {
    id: 8,
    title: "صيانة أودي",
    description: "تشخيص وصيانة متقدمة لسيارات أودي",
    category: "التشخيص",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%B5%D9%8A%D8%A7%D9%86%D8%A9_%D8%A3%D9%88%D8%AF%D9%8A%27._Th.png-5yAQnrjWSgNg0odwvwD9FpYRveiGtQ.webp",
  },
  {
    id: 9,
    title: "صيانة بورش",
    description: "خدمة متخصصة للسيارات الرياضية",
    category: "الصيانة المتخصصة",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%B5%D9%8A%D8%A7%D9%86%D8%A9_%D8%A8%D9%88%D8%B1%D8%B4%27._Th.png-WfjfbKTJ2WG0SE7IMVGw7mXPbAMeBF.webp",
  },
  {
    id: 10,
    title: "تقنيات ذكية",
    description: "ورشة المستقبل بتقنيات الذكاء الاصطناعي",
    category: "التقنيات المتقدمة",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DALL%C2%B7E%202025-03-16%2010.42.45%20-%20A%20high-tech%20auto%20repair%20workshop%20using%20smart%20diagnostic%20software.%20The%20image%20showcases%20a%20mechanic%20analyzing%20real-time%20vehicle%20data%20on%20a%20large%20interacti-bmtF5lDCvO22sLOjtlYWZCl1Vo3hVR.webp",
  },
]

const categories = [
  "الكل",
  "إصلاح المحرك",
  "الصيانة الدورية",
  "النظام الكهربائي",
  "التشخيص",
  "الصيانة المتخصصة",
  "الخدمة المتنقلة",
  "التقنيات المتقدمة",
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DALL%C2%B7E%202025-03-16%2010.42.45%20-%20A%20high-tech%20auto%20repair%20workshop%20using%20smart%20diagnostic%20software.%20The%20image%20showcases%20a%20mechanic%20analyzing%20real-time%20vehicle%20data%20on%20a%20large%20interacti-bmtF5lDCvO22sLOjtlYWZCl1Vo3hVR.webp')`,
          }}
        >
          <div className="absolute inset-0 gradient-tech"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow-lg">معرض أعمالنا</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            شاهد نماذج من أعمالنا المتميزة في صيانة وإصلاح جميع أنواع السيارات
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category, index) => (
              <button
                key={index}
                className="px-6 py-3 bg-white text-gray-700 rounded-full border border-gray-300 hover:bg-blue-600 hover:text-white transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item) => (
              <Card
                key={item.id}
                className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-2">
                      {item.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-blue-600 font-medium">{item.category}</span>
                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">عرض التفاصيل</button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="btn-tech text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105">
              عرض المزيد من الأعمال
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">1000+</div>
              <div className="text-gray-600">مشروع مكتمل</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
              <div className="text-gray-600">عميل راضٍ</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">10+</div>
              <div className="text-gray-600">سنوات خبرة</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-600">خدمة متاحة</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Structured Data for Gallery Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: "معرض أعمال ورشة متنقلة لصيانة السيارات",
            description: "معرض صور لأعمال صيانة وإصلاح السيارات في شمال الرياض",
            url: "https://hassan772.com/gallery",
            provider: {
              "@type": "AutoRepair",
              name: "ورشة متنقلة لصيانة السيارات",
              telephone: "+966552776715",
            },
            image: galleryItems.map((item) => ({
              "@type": "ImageObject",
              name: item.title,
              description: item.description,
              url: item.image,
              contentUrl: item.image,
            })),
          }),
        }}
      />
    </div>
  )
}
