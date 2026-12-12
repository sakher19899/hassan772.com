import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Wrench,
  Settings,
  Zap,
  Shield,
  Gauge,
  Car,
  Key,
  Phone,
  MessageCircle,
  CheckCircle,
  Clock,
  Award,
} from "lucide-react"

export const metadata: Metadata = {
  title: "خدمات صيانة السيارات المتنقلة في شمال الرياض - جميع الأنواع والعلامات التجارية",
  description:
    "خدمات صيانة السيارات المتنقلة الشاملة في شمال الرياض: الصيانة الدورية، إصلاح المحرك، النظام الكهربائي، الفرامل، التعليق، فتح الأبواب، تشخيص الكمبيوتر. خدمة 24/7 لجميع أنواع السيارات الألمانية والأوروبية واليابانية.",
  keywords: [
    "خدمات صيانة السيارات",
    "صيانة دورية",
    "إصلاح المحرك",
    "النظام الكهربائي",
    "نظام الفرامل",
    "نظام التعليق",
    "فتح أبواب السيارات",
    "تشخيص الكمبيوتر",
    "صيانة متنقلة",
    "شمال الرياض",
    "خدمة 24/7",
    "قطع غيار أصلية",
    "ضمان شامل",
  ],
  openGraph: {
    title: "خدمات صيانة السيارات المتنقلة - شمال الرياض",
    description:
      "خدمات صيانة شاملة لجميع أنواع السيارات. صيانة دورية، إصلاح المحرك، الكهرباء، الفرامل، والمزيد. خدمة 24/7.",
    url: "https://hassan772.com/services",
  },
  alternates: {
    canonical: "https://hassan772.com/services",
  },
}

const services = [
  {
    icon: Wrench,
    title: "الصيانة الدورية",
    description: "خدمة صيانة شاملة للحفاظ على أداء سيارتك في أفضل حالاته",
    details:
      "نقدم خدمة صيانة دورية شاملة تشمل تغيير الزيوت والفلاتر، فحص جميع السوائل، تنظيف المحرك، وفحص شامل لجميع أجزاء السيارة. نستخدم قطع غيار أصلية ومواد عالية الجودة مع ضمان شامل على العمل.",
    features: [
      "تغيير زيت المحرك وفلتر الزيت",
      "تغيير فلتر الهواء وفلتر الوقود",
      "فحص وتعبئة جميع السوائل",
      "فحص البطارية ونظام الشحن",
      "فحص الإطارات وضغط الهواء",
      "صيانة نظام التكييف",
      "فحص الأضواء والإشارات",
      "تنظيف المحرك من الخارج",
    ],
    price: "ابتداءً من 150 ريال",
    duration: "1-2 ساعة",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: Settings,
    title: "إصلاح المحرك",
    description: "تشخيص وإصلاح جميع مشاكل المحرك بأحدث التقنيات",
    details:
      "فريقنا المتخصص يقوم بتشخيص دقيق لمشاكل المحرك باستخدام أحدث أجهزة الكمبيوتر والتشخيص. نصلح جميع أنواع أعطال المحرك من البسيطة إلى المعقدة مع ضمان على العمل والقطع.",
    features: [
      "تشخيص الأعطال بالكمبيوتر",
      "إصلاح مشاكل الاحتراق",
      "تنظيف وإصلاح البخاخات",
      "إصلاح نظام الإشعال",
      "ضبط صمامات المحرك",
      "إصلاح تسريبات الزيت",
      "استبدال قطع المحرك التالفة",
      "اختبار الأداء بعد الإصلاح",
    ],
    price: "حسب نوع العطل",
    duration: "2-4 ساعات",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    icon: Zap,
    title: "النظام الكهربائي",
    description: "إصلاح وصيانة جميع الأنظمة الكهربائية في السيارة",
    details:
      "نتخصص في إصلاح جميع مشاكل النظام الكهربائي من البطارية إلى أنظمة الإضاءة المتقدمة. فريقنا مدرب على أحدث أنظمة السيارات الكهربائية والهجينة.",
    features: [
      "فحص وإصلاح البطارية",
      "إصلاح الدينامو والمولد",
      "صيانة نظام الإضاءة",
      "إصلاح الأسلاك والتوصيلات",
      "برمجة وحدات التحكم",
      "إصلاح نظام التشغيل",
      "صيانة أجهزة الاستشعار",
      "إصلاح شاشات العرض",
    ],
    price: "ابتداءً من 100 ريال",
    duration: "1-3 ساعات",
    color: "from-yellow-500 to-orange-500",
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
  {
    icon: Shield,
    title: "نظام الفرامل",
    description: "فحص وإصلاح نظام الفرامل لضمان سلامتك",
    details:
      "سلامتك أولويتنا، لذلك نقدم خدمة شاملة لفحص وإصلاح نظام الفرامل. نستخدم قطع غيار أصلية ونتبع أعلى معايير السلامة في العمل.",
    features: [
      "فحص تيل الفرامل",
      "تغيير أقراص الفرامل",
      "فحص زيت الفرامل وتغييره",
      "إصلاح خراطيم الفرامل",
      "فحص نظام ABS",
      "ضبط فرامل اليد",
      "اختبار كفاءة الفرامل",
      "تنظيف نظام الفرامل",
    ],
    price: "ابتداءً من 200 ريال",
    duration: "1-2 ساعة",
    color: "from-red-500 to-red-600",
    bgColor: "bg-red-50",
    iconColor: "text-red-600",
  },
  {
    icon: Gauge,
    title: "نظام التعليق",
    description: "صيانة وإصلاح نظام التعليق والتوجيه",
    details:
      "نوفر خدمة متكاملة لصيانة وإصلاح نظام التعليق والتوجيه لضمان راحة القيادة والثبات على الطريق. نستخدم معدات متخصصة لضبط زوايا العجلات.",
    features: [
      "فحص وإصلاح المساعدات",
      "تغيير المطاط والكاوتش",
      "ضبط زوايا العجلات",
      "إصلاح نظام التوجيه",
      "فحص المفاصل والوصلات",
      "إصلاح نظام التوجيه المعزز",
      "اختبار الثبات والتوازن",
      "صيانة نظام التعليق الهوائي",
    ],
    price: "ابتداءً من 180 ريال",
    duration: "2-3 ساعات",
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    icon: Key,
    title: "فتح أبواب السيارات",
    description: "خدمة فتح أبواب السيارات المقفلة بطرق احترافية",
    details:
      "خدمة طوارئ متاحة على مدار الساعة لفتح أبواب السيارات المقفلة. نستخدم تقنيات حديثة وآمنة لا تترك أي أضرار على السيارة. فريقنا مدرب ومرخص لهذا النوع من الخدمات.",
    features: [
      "فتح جميع أنواع السيارات",
      "تقنيات حديثة بدون أضرار",
      "خدمة طوارئ سريعة",
      "استخراج المفاتيح المكسورة",
      "برمجة المفاتيح الذكية",
      "فتح صندوق السيارة",
      "خدمة 24/7",
      "وصول سريع خلال 30 دقيقة",
    ],
    price: "ابتداءً من 80 ريال",
    duration: "15-30 دقيقة",
    color: "from-pink-500 to-pink-600",
    bgColor: "bg-pink-50",
    iconColor: "text-pink-600",
  },
  {
    icon: Car,
    title: "خدمات متنوعة",
    description: "خدمات شاملة متنوعة لجميع احتياجات سيارتك",
    details:
      "نقدم مجموعة واسعة من الخدمات الإضافية التي تحتاجها سيارتك. من التشخيص المتقدم إلى الخدمات الطارئة، نحن هنا لخدمتك في أي وقت.",
    features: [
      "تشخيص الكمبيوتر المتقدم",
      "برمجة المفاتيح الذكية",
      "إصلاح الإطارات",
      "خدمة الطوارئ السريعة",
      "تنظيف المحرك",
      "فحص شامل قبل السفر",
      "صيانة أنظمة الأمان",
      "استشارات فنية مجانية",
    ],
    price: "حسب نوع الخدمة",
    duration: "متغير",
    color: "from-indigo-500 to-indigo-600",
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">خدماتنا المتخصصة</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            نقدم مجموعة شاملة من خدمات صيانة وإصلاح السيارات بأعلى معايير الجودة والاحترافية
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-6">
                  <div className="flex items-center space-x-4 space-x-reverse mb-4">
                    <div className={`p-4 ${service.bgColor} rounded-2xl`}>
                      <service.icon className={`w-8 h-8 ${service.iconColor}`} />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-800">{service.title}</CardTitle>
                      <CardDescription className="text-lg text-gray-600 mt-2">{service.description}</CardDescription>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{service.details}</p>
                </CardHeader>

                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="font-bold text-gray-800 mb-3">الخدمات المشمولة:</h4>
                      <ul className="space-y-2">
                        {service.features.slice(0, 4).map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center space-x-3 space-x-reverse text-sm text-gray-700"
                          >
                            <CheckCircle className={`w-4 h-4 ${service.iconColor} flex-shrink-0`} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-3">خدمات إضافية:</h4>
                      <ul className="space-y-2">
                        {service.features.slice(4).map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center space-x-3 space-x-reverse text-sm text-gray-700"
                          >
                            <CheckCircle className={`w-4 h-4 ${service.iconColor} flex-shrink-0`} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 p-4 bg-gray-100 rounded-xl">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2 space-x-reverse text-gray-600 mb-1">
                        <span className="text-2xl">💰</span>
                        <span className="text-sm font-medium">السعر</span>
                      </div>
                      <p className="text-sm font-bold text-gray-800">{service.price}</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2 space-x-reverse text-gray-600 mb-1">
                        <Clock className="w-5 h-5" />
                        <span className="text-sm font-medium">المدة</span>
                      </div>
                      <p className="text-sm font-bold text-gray-800">{service.duration}</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2 space-x-reverse text-gray-600 mb-1">
                        <Award className="w-5 h-5" />
                        <span className="text-sm font-medium">الضمان</span>
                      </div>
                      <p className="text-sm font-bold text-gray-800">سنة كاملة</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">احجز خدمتك الآن</h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto">تواصل معنا للحصول على استشارة مجانية وحجز موعد لخدمة سيارتك</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="tel:0552776715"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-3 space-x-reverse"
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
      </section>

      <Footer />

      {/* Structured Data for Services */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "خدمات صيانة السيارات المتنقلة",
            description: "خدمات صيانة وإصلاح السيارات المتنقلة الشاملة في شمال الرياض",
            provider: {
              "@type": "AutoRepair",
              name: "ورشة متنقلة لصيانة السيارات",
              telephone: "+966552776715",
              address: {
                "@type": "PostalAddress",
                addressLocality: "الرياض",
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
