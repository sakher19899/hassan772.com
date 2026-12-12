import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Clock, MapPin } from "lucide-react"

const stats = [
  {
    icon: Users,
    number: "1000+",
    label: "عميل راضٍ",
    description: "خدمنا أكثر من ألف عميل في شمال الرياض",
  },
  {
    icon: Clock,
    number: "10+",
    label: "سنوات خبرة",
    description: "خبرة واسعة في مجال صيانة السيارات",
  },
  {
    icon: Award,
    number: "100%",
    label: "جودة مضمونة",
    description: "نضمن جودة العمل وقطع الغيار المستخدمة",
  },
  {
    icon: MapPin,
    number: "24/7",
    label: "خدمة متاحة",
    description: "متاحون على مدار الساعة في شمال الرياض",
  },
]

const features = [
  {
    title: "فريق متخصص",
    description: "فريق من أمهر الفنيين المتخصصين في صيانة جميع أنواع السيارات",
    icon: "👨‍🔧",
  },
  {
    title: "أحدث المعدات",
    description: "نستخدم أحدث الأجهزة والمعدات لتشخيص وإصلاح السيارات",
    icon: "🔧",
  },
  {
    title: "خدمة متنقلة",
    description: "نأتي إليك أينما كنت في شمال الرياض لتوفير الوقت والجهد",
    icon: "🚗",
  },
  {
    title: "أسعار منافسة",
    description: "أسعار عادلة ومنافسة مع شفافية كاملة في التعامل",
    icon: "💰",
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">من نحن</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            نحن ورشة متخصصة في صيانة وإصلاح السيارات بخدمة متنقلة في شمال الرياض. نفخر بتقديم خدمات عالية الجودة مع فريق
            من أمهر الفنيين المتخصصين وأحدث المعدات والتقنيات في مجال صيانة السيارات.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</h3>
                <h4 className="text-lg font-semibold text-gray-700 mb-2">{stat.label}</h4>
                <p className="text-sm text-gray-600">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="text-4xl flex-shrink-0">{feature.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">رؤيتنا ورسالتنا</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h4 className="text-xl font-semibold mb-4 text-blue-200">رؤيتنا</h4>
              <p className="text-lg leading-relaxed">
                أن نكون الخيار الأول لخدمات صيانة السيارات المتنقلة في الرياض، ونقدم خدمات عالية الجودة تفوق توقعات
                عملائنا.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-4 text-blue-200">رسالتنا</h4>
              <p className="text-lg leading-relaxed">
                تقديم خدمات صيانة وإصلاح السيارات بأعلى معايير الجودة والاحترافية، مع الالتزام بالمواعيد والشفافية في
                التعامل.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
