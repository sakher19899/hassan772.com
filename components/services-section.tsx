import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Wrench, Settings, Zap, Shield, Gauge, Car, Phone, MessageCircle, CheckCircle } from "lucide-react"
import Image from "next/image"

const services = [
  {
    icon: Wrench,
    title: "الصيانة الدورية",
    description: "تغيير الزيت والفلاتر، فحص شامل للمحرك، صيانة نظام التبريد والتكييف",
    features: ["تغيير زيت المحرك", "تغيير الفلاتر", "فحص السوائل", "صيانة التكييف"],
    color: "from-secondary-500 to-secondary-600",
    bgColor: "bg-secondary-50",
    iconColor: "text-secondary-600",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%B5%D9%8A%D8%A7%D9%86%D8%A9_%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3%27._.png-Inj55J7VMd8OND19oilZIZFW7Maqlg.webp",
  },
  {
    icon: Settings,
    title: "إصلاح المحرك",
    description: "تشخيص وإصلاح جميع مشاكل المحرك باستخدام أحدث الأجهزة",
    features: ["تشخيص الأعطال", "إصلاح المحرك", "تنظيف البخاخات", "ضبط الصمامات"],
    color: "from-slate-600 to-slate-700",
    bgColor: "bg-slate-50",
    iconColor: "text-slate-600",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%AA%D9%88%D8%B6%D9%8A%D8%A8_%D9%85%D9%83%D9%8A%D9%86%D8%A9%27._T.png-eiCIbB7LkzJbZl7ba6fYGBy8Q97TzD.webp",
  },
  {
    icon: Zap,
    title: "النظام الكهربائي",
    description: "إصلاح وصيانة جميع الأنظمة الكهربائية في السيارة",
    features: ["فحص البطارية", "إصلاح الدينامو", "صيانة الإضاءة", "إصلاح الأسلاك"],
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A_%D8%B3%D9%8A%D8%A7%D8%B1%D8%A7%D8%AA_.png-GIGcrXY9aZK4p175jHADUEBWJjWTqi.webp",
  },
  {
    icon: Shield,
    title: "نظام الفرامل",
    description: "فحص وإصلاح نظام الفرامل لضمان سلامتك",
    features: ["تغيير تيل الفرامل", "فحص الأقراص", "تغيير زيت الفرامل", "إصلاح الخراطيم"],
    color: "from-accent-500 to-accent-600",
    bgColor: "bg-accent-50",
    iconColor: "text-accent-600",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%B5%D9%8A%D8%A7%D9%86%D8%A9_%D8%A8%D9%8A_%D8%A7%D9%85_%D8%AF%D8%A8%D9%84.png-ioPQFHLJ6QIHPbrm0CTgQGIkeWy5jv.webp",
  },
  {
    icon: Gauge,
    title: "نظام التعليق",
    description: "صيانة وإصلاح نظام التعليق والتوجيه",
    features: ["إصلاح المساعدات", "تغيير المطاط", "ضبط زوايا العجلات", "صيانة التوجيه"],
    color: "from-yellow-500 to-yellow-600",
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-600",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%B5%D9%8A%D8%A7%D9%86%D8%A9_%D8%B1%D9%86%D8%AC_%D8%B1%D9%88%D9%81%D8%B1%27.png-q7aKkvBKjaKZ0Up3tCv5BOAbGkicw4.webp",
  },
  {
    icon: Car,
    title: "تشخيص متقدم",
    description: "تشخيص متقدم باستخدام أحدث التقنيات",
    features: ["تشخيص الكمبيوتر", "برمجة المفاتيح", "فحص الأنظمة", "تحليل البيانات"],
    color: "from-primary-600 to-primary-700",
    bgColor: "bg-primary-50",
    iconColor: "text-primary-600",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D9%81%D8%AD%D8%B5_%D9%83%D9%85%D8%A8%D9%8A%D9%88%D8%AA%D8%B1_%D8%A7%D9%84%D8%B3.png-kw97C4kz1VeiKWOaNwSIO0eEjuc0N3.webp",
  },
]

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-12 sm:py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 tech-grid opacity-10"></div>
      <div className="absolute top-10 left-10 w-32 h-32 sm:w-64 sm:h-64 bg-blue-500/5 rounded-full blur-3xl animate-float"></div>

      <div className="w-full px-3 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-20">
          <div className="inline-flex items-center space-x-2 space-x-reverse glass-effect-strong text-primary-600 rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-4 sm:mb-6">
            <Wrench className="w-4 sm:w-5 h-4 sm:h-5" />
            <span className="text-sm sm:text-base font-bold">خدماتنا المتخصصة</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 sm:mb-8 text-shadow-lg px-2">
            خدمات صيانة شاملة ومتخصصة
          </h2>
          <p className="text-sm sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-2">
            نقدم مجموعة شاملة من خدمات صيانة وإصلاح السيارات بأعلى معايير الجودة والاحترافية
          </p>
        </div>

        {/* Services Grid - Mobile Optimized */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 mb-12 sm:mb-20">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group border-0 shadow-custom-lg overflow-hidden gradient-card card-hover-subtle"
            >
              <div className="relative h-32 sm:h-48 overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-85`}></div>
                <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                  <div className="p-2 sm:p-3 glass-effect-strong rounded-lg">
                    <service.icon className="w-5 sm:w-8 h-5 sm:h-8 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 sm:p-3">
                    <h3 className="text-base sm:text-xl font-bold text-white text-shadow-lg">{service.title}</h3>
                  </div>
                </div>
              </div>

              <CardHeader className="text-center pb-3 sm:pb-4 p-3 sm:p-6">
                <CardDescription className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0 p-3 sm:p-6">
                <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center space-x-2 sm:space-x-3 space-x-reverse text-xs sm:text-sm text-gray-700"
                    >
                      <div className={`p-1 sm:p-2 rounded-full ${service.bgColor} flex-shrink-0`}>
                        <CheckCircle className={`w-3 sm:w-4 h-3 sm:h-4 ${service.iconColor}`} />
                      </div>
                      <span className="font-semibold">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className={`p-3 sm:p-4 ${service.bgColor} rounded-lg glass-effect border border-gray-200/50`}>
                  <p className={`text-xs sm:text-sm font-bold ${service.iconColor} text-center`}>
                    ضمان شامل على الخدمة والقطع
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section - Mobile Optimized */}
        <div className="text-center">
          <div className="gradient-tech rounded-2xl p-6 sm:p-12 text-white shadow-tech-xl relative overflow-hidden">
            <div className="absolute inset-0 tech-grid-dense opacity-10"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center space-x-2 space-x-reverse glass-effect-strong rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-4 sm:mb-6">
                <Phone className="w-4 sm:w-6 h-4 sm:h-6 text-green-400" />
                <span className="text-sm sm:text-lg font-bold">خدمة فورية</span>
              </div>
              <h3 className="text-xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-8 text-shadow-tech">
                هل تحتاج إلى خدمة فورية؟
              </h3>
              <p className="text-sm sm:text-lg lg:text-xl mb-6 sm:mb-10 text-blue-100 leading-relaxed max-w-3xl mx-auto px-2">
                نحن متاحون على مدار الساعة لخدمتك في أي مكان في شمال الرياض
                <span className="block mt-2 text-xs sm:text-base text-purple-200">
                  استجابة سريعة خلال 30 دقيقة من الاتصال
                </span>
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center px-3">
                <a
                  href="tel:0552776715"
                  className="btn-accent text-white px-6 sm:px-12 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-3 space-x-reverse border-2 border-accent-400"
                >
                  <div className="bg-white/30 p-2 rounded-full">
                    <Phone className="w-4 sm:w-6 h-4 sm:h-6" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-red-100">اتصل الآن</div>
                    <div className="text-base sm:text-lg font-bold">0552776715</div>
                  </div>
                </a>
                <a
                  href="https://wa.me/966552776715"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-primary-600 hover:bg-gray-50 px-6 sm:px-12 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-3 space-x-reverse border-2 border-white"
                >
                  <div className="bg-primary-100 p-2 rounded-full">
                    <MessageCircle className="w-4 sm:w-6 h-4 sm:h-6 text-primary-600" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-primary-500">تواصل معنا</div>
                    <div className="text-base sm:text-lg font-bold">عبر الواتساب</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
