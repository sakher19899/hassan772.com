import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Key, Clock, Shield, Phone, MessageCircle, AlertTriangle, Star } from "lucide-react"

export const metadata: Metadata = {
  title: "فتح أبواب السيارات المقفلة - خدمة طوارئ 24/7 في شمال الرياض",
  description:
    "خدمة فتح أبواب السيارات المقفلة في شمال الرياض. خدمة طوارئ متاحة 24/7، وصول سريع خلال 30 دقيقة، تقنيات حديثة بدون أضرار. اتصل الآن: 0552776715",
  keywords: [
    "فتح أبواب السيارات",
    "فتح السيارة المقفلة",
    "خدمة طوارئ السيارات",
    "فتح باب السيارة",
    "شمال الرياض",
    "خدمة 24/7",
    "فتح السيارة بدون أضرار",
    "استخراج المفاتيح",
    "برمجة المفاتيح",
    "فتح صندوق السيارة",
  ],
  openGraph: {
    title: "فتح أبواب السيارات المقفلة - خدمة طوارئ 24/7",
    description: "خدمة فتح أبواب السيارات المقفلة في شمال الرياض. خدمة طوارئ سريعة وآمنة.",
    url: "https://hassan772.com/door-unlock",
  },
  alternates: {
    canonical: "https://hassan772.com/door-unlock",
  },
}

const features = [
  {
    icon: Shield,
    title: "بدون أضرار",
    description: "نستخدم تقنيات حديثة وآمنة لا تترك أي أضرار على السيارة",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: Clock,
    title: "خدمة سريعة",
    description: "نصل إليك خلال 30 دقيقة ونفتح الباب في 5-15 دقيقة",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: Key,
    title: "جميع الأنواع",
    description: "نفتح جميع أنواع السيارات الحديثة والقديمة",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: Star,
    title: "خدمة 24/7",
    description: "متاحون على مدار الساعة لحالات الطوارئ",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
]

const services = [
  {
    title: "فتح أبواب السيارة",
    description: "فتح الأبواب المقفلة بطرق احترافية",
    price: "ابتداءً من 80 ريال",
    duration: "5-15 دقيقة",
  },
  {
    title: "فتح صندوق السيارة",
    description: "فتح صندوق السيارة الخلفي",
    price: "ابتداءً من 100 ريال",
    duration: "10-20 دقيقة",
  },
  {
    title: "استخراج المفاتيح المكسورة",
    description: "إزالة المفاتيح المكسورة من الأقفال",
    price: "ابتداءً من 120 ريال",
    duration: "15-30 دقيقة",
  },
  {
    title: "برمجة المفاتيح الذكية",
    description: "برمجة مفاتيح جديدة للسيارات الحديثة",
    price: "حسب نوع السيارة",
    duration: "30-60 دقيقة",
  },
]

const carTypes = [
  "تويوتا",
  "هوندا",
  "نيسان",
  "مرسيدس",
  "BMW",
  "أودي",
  "لكزس",
  "إنفينيتي",
  "هيونداي",
  "كيا",
  "فورد",
  "شيفروليه",
]

const testimonials = [
  {
    name: "أحمد محمد",
    text: "خدمة ممتازة! وصلوا خلال 20 دقيقة وفتحوا الباب بدون أي أضرار",
    rating: 5,
  },
  {
    name: "سارة العتيبي",
    text: "احترافية عالية وسرعة في الاستجابة. أنصح بشدة",
    rating: 5,
  },
  {
    name: "خالد الشمري",
    text: "تعطلت سيارتي ليلاً وساعدوني فوراً. شكراً لكم",
    rating: 5,
  },
]

export default function DoorUnlockPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A_%D8%B3%D9%8A%D8%A7%D8%B1%D8%A7%D8%AA_.png-GIGcrXY9aZK4p175jHADUEBWJjWTqi.webp')`,
          }}
        >
          <div className="absolute inset-0 gradient-tech"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 space-x-reverse bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
              <Key className="w-5 h-5 text-yellow-400" />
              <span className="text-base font-semibold">خدمة طوارئ 24/7</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow-lg">فتح أبواب السيارات</h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              خدمة فتح أبواب السيارات المقفلة بطرق احترافية وآمنة
              <span className="block mt-2 text-blue-200">بدون أضرار - خدمة سريعة - متاح 24/7</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="tel:0552776715"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-3 space-x-reverse"
              >
                <Phone className="w-6 h-6" />
                <span>اتصل الآن: 0552776715</span>
              </a>
              <a
                href="https://wa.me/966552776715"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-3 space-x-reverse"
              >
                <MessageCircle className="w-6 h-6" />
                <span>واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">لماذا تختارنا؟</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              نقدم خدمة فتح أبواب السيارات بأعلى معايير الجودة والأمان
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div
                    className={`${feature.bgColor} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4`}
                  >
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">خدماتنا المتخصصة</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">نقدم مجموعة شاملة من خدمات فتح الأقفال والمفاتيح</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-800">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-sm text-gray-500">السعر:</span>
                      <p className="font-bold text-blue-600">{service.price}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">المدة:</span>
                      <p className="font-bold text-green-600">{service.duration}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Car Types Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">العلامات التجارية المدعومة</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              نفتح جميع أنواع السيارات من مختلف العلامات التجارية
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {carTypes.map((car, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Key className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-800">{car}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">كيف نعمل؟</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">عملية بسيطة وسريعة لفتح سيارتك</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">اتصل بنا</h3>
              <p className="text-gray-600">اتصل على 0552776715 أو راسلنا عبر الواتساب</p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">نصل إليك</h3>
              <p className="text-gray-600">نصل إلى موقعك خلال 30 دقيقة</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">نفتح الباب</h3>
              <p className="text-gray-600">نفتح باب سيارتك بأمان خلال 5-15 دقيقة</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">تدفع وتنطلق</h3>
              <p className="text-gray-600">تدفع المبلغ وتنطلق بسيارتك</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">آراء عملائنا</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">ماذا يقول عملاؤنا عن خدمة فتح الأبواب</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
                  <p className="font-bold text-gray-800">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-20 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <AlertTriangle className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">حالة طوارئ؟</h2>
            <p className="text-xl mb-8">
              أقفلت مفاتيحك داخل السيارة؟ لا تقلق! نحن هنا لمساعدتك
              <span className="block mt-2">خدمة طوارئ متاحة 24 ساعة / 7 أيام</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="tel:0552776715"
                className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-3 space-x-reverse"
              >
                <Phone className="w-6 h-6" />
                <span>اتصل فوراً: 0552776715</span>
              </a>
              <a
                href="https://wa.me/966552776715?text=حالة طوارئ - أحتاج فتح باب السيارة"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-3 space-x-reverse"
              >
                <MessageCircle className="w-6 h-6" />
                <span>واتساب طوارئ</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Structured Data for Door Unlock Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "فتح أبواب السيارات المقفلة",
            description: "خدمة فتح أبواب السيارات المقفلة في شمال الرياض - خدمة طوارئ 24/7",
            url: "https://hassan772.com/door-unlock",
            provider: {
              "@type": "AutoRepair",
              name: "ورشة متنقلة لصيانة السيارات",
              telephone: "+966552776715",
              address: {
                "@type": "PostalAddress",
                addressLocality: "الرياض",
                addressRegion: "شمال الرياض",
                addressCountry: "SA",
              },
            },
            areaServed: "شمال الرياض",
            availableChannel: {
              "@type": "ServiceChannel",
              servicePhone: "+966552776715",
              availableLanguage: "ar",
            },
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              opens: "00:00",
              closes: "23:59",
            },
            offers: services.map((service) => ({
              "@type": "Offer",
              name: service.title,
              description: service.description,
              price: service.price,
              priceCurrency: "SAR",
            })),
          }),
        }}
      />
    </div>
  )
}
