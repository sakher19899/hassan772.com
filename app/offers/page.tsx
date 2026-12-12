import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Percent, Gift, Clock, Phone, MessageCircle, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "العروض والخصومات الحصرية - ورشة متنقلة لصيانة السيارات شمال الرياض",
  description:
    "استفد من عروضنا الحصرية على خدمات صيانة السيارات في شمال الرياض. خصومات تصل إلى 40% على الصيانة الدورية، فحص الكمبيوتر، فتح الأبواب، والمزيد. عروض محدودة!",
  keywords: [
    "عروض صيانة السيارات",
    "خصومات الصيانة",
    "عروض خاصة",
    "خصم صيانة دورية",
    "عروض فحص الكمبيوتر",
    "خصم فتح الأبواب",
    "عروض العملاء الجدد",
    "باقة الصيانة السنوية",
    "عروض نهاية الأسبوع",
    "شمال الرياض",
  ],
  openGraph: {
    title: "العروض والخصومات الحصرية - ورشة متنقلة",
    description: "استفد من عروضنا الحصرية وخصومات تصل إلى 40% على خدمات صيانة السيارات.",
    url: "https://hassan772.com/offers",
  },
  alternates: {
    canonical: "https://hassan772.com/offers",
  },
}

const offers = [
  {
    title: "عرض الصيانة الشاملة",
    originalPrice: "300",
    discountedPrice: "199",
    discount: "35%",
    description: "صيانة شاملة تشمل تغيير الزيت والفلاتر وفحص شامل للسيارة",
    features: [
      "تغيير زيت المحرك",
      "تغيير فلتر الزيت",
      "تغيير فلتر الهواء",
      "فحص شامل للسوائل",
      "فحص البطارية",
      "تقرير مفصل",
    ],
    validity: "صالح حتى نهاية الشهر",
    badge: "الأكثر طلباً",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "عرض فحص الكمبيوتر",
    originalPrice: "150",
    discountedPrice: "99",
    discount: "35%",
    description: "فحص شامل بالكمبيوتر لتشخيص جميع أعطال السيارة",
    features: ["فحص كمبيوتر شامل", "تشخيص الأعطال", "تقرير مفصل", "استشارة فنية", "توضيح المشاكل", "خطة الإصلاح"],
    validity: "صالح لمدة أسبوعين",
    badge: "عرض محدود",
    color: "from-green-500 to-green-600",
  },
  {
    title: "عرض العملاء الجدد",
    originalPrice: "200",
    discountedPrice: "120",
    discount: "40%",
    description: "خصم خاص للعملاء الجدد على أول خدمة صيانة",
    features: ["خصم 40% على أول خدمة", "فحص مجاني", "استشارة فنية", "ضمان شامل", "خدمة متنقلة", "أولوية في المواعيد"],
    validity: "للعملاء الجدد فقط",
    badge: "عملاء جدد",
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "عرض فتح الأبواب",
    originalPrice: "120",
    discountedPrice: "80",
    discount: "35%",
    description: "خدمة فتح أبواب السيارات بأسعار مخفضة",
    features: [
      "فتح جميع أنواع السيارات",
      "بدون أضرار",
      "خدمة سريعة",
      "متاح 24/7",
      "وصول خلال 30 دقيقة",
      "ضمان على الخدمة",
    ],
    validity: "صالح طوال الشهر",
    badge: "طوارئ",
    color: "from-red-500 to-red-600",
  },
  {
    title: "باقة الصيانة السنوية",
    originalPrice: "1200",
    discountedPrice: "899",
    discount: "25%",
    description: "باقة صيانة سنوية شاملة مع خصومات إضافية",
    features: [
      "4 صيانات دورية",
      "فحص كمبيوتر مجاني",
      "خصم 20% على القطع",
      "أولوية في المواعيد",
      "خدمة طوارئ مجانية",
      "ضمان ممتد",
    ],
    validity: "صالح لمدة سنة كاملة",
    badge: "الأفضل قيمة",
    color: "from-orange-500 to-orange-600",
  },
  {
    title: "عرض نهاية الأسبوع",
    originalPrice: "250",
    discountedPrice: "175",
    discount: "30%",
    description: "خصم خاص على جميع الخدمات في نهاية الأسبوع",
    features: [
      "خصم 30% على جميع الخدمات",
      "صالح الخميس والجمعة",
      "يشمل جميع أنواع الصيانة",
      "خدمة متنقلة",
      "فحص مجاني",
      "ضمان شامل",
    ],
    validity: "الخميس والجمعة فقط",
    badge: "نهاية الأسبوع",
    color: "from-teal-500 to-teal-600",
  },
]

const seasonalOffers = [
  {
    title: "عرض الشتاء",
    description: "فحص شامل لنظام التدفئة والبطارية",
    discount: "25%",
    icon: "❄️",
  },
  {
    title: "عرض الصيف",
    description: "صيانة نظام التكييف والتبريد",
    discount: "30%",
    icon: "☀️",
  },
  {
    title: "عرض العيد",
    description: "صيانة شاملة قبل السفر",
    discount: "40%",
    icon: "🎉",
  },
]

export default function OffersPage() {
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
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 space-x-reverse bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
              <Percent className="w-5 h-5 text-yellow-400" />
              <span className="text-base font-semibold">عروض وخصومات حصرية</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow-lg">العروض والخصومات</h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              استفد من عروضنا الحصرية واحصل على أفضل خدمات صيانة السيارات بأسعار مميزة
              <span className="block mt-2 text-blue-200">وفر حتى 40% على خدماتنا المتميزة</span>
            </p>
          </div>
        </div>
      </section>

      {/* Main Offers */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">العروض الحالية</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">اختر العرض المناسب لك واستفد من خصوماتنا الحصرية</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer, index) => (
              <Card
                key={index}
                className="relative border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Discount Badge */}
                <div
                  className={`absolute top-4 right-4 bg-gradient-to-r ${offer.color} text-white px-3 py-1 rounded-full text-sm font-bold`}
                >
                  -{offer.discount}
                </div>

                {/* Offer Badge */}
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-yellow-400 text-yellow-900 font-bold">
                    {offer.badge}
                  </Badge>
                </div>

                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-bold text-gray-800 mt-8">{offer.title}</CardTitle>
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <span className="text-3xl font-bold text-green-600">{offer.discountedPrice} ريال</span>
                    <span className="text-lg text-gray-500 line-through">{offer.originalPrice} ريال</span>
                  </div>
                  <p className="text-gray-600">{offer.description}</p>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3 mb-6">
                    {offer.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3 space-x-reverse">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-blue-50 p-3 rounded-lg mb-4">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-blue-800 font-medium">{offer.validity}</span>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-3">
                    <a
                      href="tel:0552776715"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold text-center transition-all duration-300 transform hover:scale-105"
                    >
                      احجز الآن: 0552776715
                    </a>
                    <a
                      href={`https://wa.me/966552776715?text=أريد الاستفادة من ${offer.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold text-center transition-all duration-300 transform hover:scale-105"
                    >
                      واتساب
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Offers */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">العروض الموسمية</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">عروض خاصة حسب الموسم لضمان أفضل أداء لسيارتك</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {seasonalOffers.map((offer, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="text-6xl mb-4">{offer.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{offer.title}</h3>
                  <p className="text-gray-600 mb-4">{offer.description}</p>
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full inline-block font-bold">
                    خصم {offer.discount}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Terms and Conditions */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-0 shadow-lg">
            <CardHeader className="bg-gray-800 text-white">
              <CardTitle className="text-2xl font-bold">شروط وأحكام العروض</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-800 mb-3">الشروط العامة:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• العروض سارية لفترة محدودة</li>
                    <li>• لا يمكن دمج العروض مع بعضها</li>
                    <li>• العروض صالحة في شمال الرياض فقط</li>
                    <li>• يجب حجز موعد مسبق</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-3">ملاحظات مهمة:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• الأسعار شاملة ضريبة القيمة المضافة</li>
                    <li>• قد تختلف الأسعار حسب نوع السيارة</li>
                    <li>• ضمان شامل على جميع الأعمال</li>
                    <li>• خدمة عملاء متاحة 24/7</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <Gift className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">لا تفوت العروض!</h2>
            <p className="text-xl mb-8">
              احجز خدمتك الآن واستفد من عروضنا الحصرية
              <span className="block mt-2">عروض محدودة لفترة قصيرة</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="tel:0552776715"
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-3 space-x-reverse"
              >
                <Phone className="w-6 h-6" />
                <span>احجز الآن: 0552776715</span>
              </a>
              <a
                href="https://wa.me/966552776715?text=أريد الاستفسار عن العروض المتاحة"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-3 space-x-reverse"
              >
                <MessageCircle className="w-6 h-6" />
                <span>واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Structured Data for Offers Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "OfferCatalog",
            name: "عروض وخصومات صيانة السيارات",
            description: "عروض حصرية على خدمات صيانة السيارات في شمال الرياض",
            url: "https://hassan772.com/offers",
            provider: {
              "@type": "AutoRepair",
              name: "ورشة متنقلة لصيانة السيارات",
              telephone: "+966552776715",
            },
            itemListElement: offers.map((offer, index) => ({
              "@type": "Offer",
              "@id": `https://hassan772.com/offers#offer-${index + 1}`,
              name: offer.title,
              description: offer.description,
              price: offer.discountedPrice,
              priceCurrency: "SAR",
              priceValidUntil: "2024-12-31",
              availability: "https://schema.org/InStock",
              validFrom: "2024-01-01",
              seller: {
                "@type": "AutoRepair",
                name: "ورشة متنقلة لصيانة السيارات",
              },
            })),
          }),
        }}
      />
    </div>
  )
}
