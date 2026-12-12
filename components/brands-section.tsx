import { Card, CardContent } from "@/components/ui/card"
import { Star, Award, Shield, Zap } from "lucide-react"

const carBrands = [
  {
    category: "السيارات الألمانية",
    brands: ["مرسيدس بنز", "بي إم دبليو", "أودي", "فولكس فاجن", "بورش"],
    color: "from-red-500 to-red-600",
    bgColor: "bg-red-50",
    icon: "🇩🇪",
    description: "خبرة متخصصة في التقنيات الألمانية المتقدمة",
  },
  {
    category: "السيارات الأوروبية",
    brands: ["فولفو", "لاند روفر", "جاكوار", "بيجو", "رينو"],
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    icon: "🇪🇺",
    description: "صيانة متقدمة للسيارات الأوروبية الفاخرة",
  },
  {
    category: "السيارات الأمريكية",
    brands: ["فورد", "شيفروليه", "جي إم سي", "كاديلاك", "دودج"],
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
    icon: "🇺🇸",
    description: "خدمة شاملة للسيارات الأمريكية القوية",
  },
  {
    category: "السيارات اليابانية",
    brands: ["تويوتا", "هوندا", "نيسان", "مازدا", "سوبارو"],
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    icon: "🇯🇵",
    description: "صيانة دقيقة للتقنيات اليابانية الموثوقة",
  },
  {
    category: "السيارات الكورية",
    brands: ["هيونداي", "كيا", "جينيسيس", "سانج يونج"],
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
    icon: "🇰🇷",
    description: "خبرة في السيارات الكورية الحديثة",
  },
]

const features = [
  {
    icon: Shield,
    title: "قطع غيار أصلية",
    description: "نستخدم قطع غيار أصلية ومعتمدة من الوكلاء المعتمدين لضمان أفضل أداء وطول العمر",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: Zap,
    title: "خدمة سريعة",
    description: "نصل إليك في أسرع وقت ممكن ونكمل العمل بكفاءة عالية دون التأثير على جودة الخدمة",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: Award,
    title: "ضمان شامل",
    description: "ضمان شامل على جميع الأعمال والقطع المستخدمة لمدة تصل إلى سنة كاملة مع خدمة ما بعد البيع",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
]

export default function BrandsSection() {
  return (
    <section id="brands" className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 space-x-reverse bg-primary-50 text-primary-600 rounded-full px-6 py-3 mb-6">
            <Star className="w-5 h-5" />
            <span className="text-base font-semibold">العلامات التجارية</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-8 text-shadow">
            نخدم جميع العلامات التجارية
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-readable">
            نتخصص في صيانة وإصلاح جميع أنواع السيارات من مختلف العلامات التجارية العالمية بخبرة واسعة وقطع غيار أصلية مع
            فريق متخصص لكل نوع من السيارات
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {carBrands.map((category, index) => (
            <Card key={index} className="group card-hover border-0 shadow-custom overflow-hidden gradient-card">
              <div className={`h-2 bg-gradient-to-r ${category.color}`}></div>
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">{category.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 text-shadow">{category.category}</h3>
                  <p className="text-base text-gray-600 leading-relaxed text-readable">{category.description}</p>
                </div>
                <div className="space-y-4">
                  {category.brands.map((brand, brandIndex) => (
                    <div
                      key={brandIndex}
                      className={`flex items-center justify-center p-4 ${category.bgColor} rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                    >
                      <span className="font-bold text-lg text-gray-700">{brand}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced Additional Info */}
        <div className="gradient-primary rounded-3xl p-12 text-white text-center shadow-custom-xl mb-20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20"></div>
          <div className="absolute bottom-0 right-0 w-56 h-56 bg-white/5 rounded-full translate-x-28 translate-y-28"></div>

          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-shadow-lg">لا تجد علامتك التجارية؟</h3>
            <p className="text-xl md:text-2xl mb-10 text-blue-100 leading-relaxed text-readable max-w-3xl mx-auto">
              نحن نعمل على جميع أنواع السيارات! اتصل بنا للاستفسار عن سيارتك
              <span className="block mt-2 text-lg text-purple-200">خبرة شاملة في جميع الأنواع والموديلات</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="tel:0552776715"
                className="bg-white text-primary-600 hover:bg-gray-50 px-12 py-5 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-custom-lg inline-flex items-center justify-center"
              >
                استفسر الآن: 0552776715
              </a>
            </div>
          </div>
        </div>

        {/* Enhanced Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div
                className={`${feature.bgColor} rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                <feature.icon className={`w-10 h-10 ${feature.color}`} />
              </div>
              <h4 className="text-2xl font-bold text-gray-800 mb-4 text-shadow">{feature.title}</h4>
              <p className="text-lg text-gray-600 leading-relaxed text-readable">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
