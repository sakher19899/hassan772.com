import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Clock, MapPin, Phone, MessageCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "من نحن - ورشة متنقلة لصيانة السيارات في شمال الرياض",
  description:
    "تعرف على ورشة متنقلة لصيانة السيارات في شمال الرياض. أكثر من 10 سنوات خبرة، فريق متخصص، وخدمة عالية الجودة. نخدم أكثر من 1000 عميل راضٍ بأحدث التقنيات والمعدات.",
  keywords: [
    "من نحن",
    "ورشة متنقلة",
    "تاريخ الشركة",
    "فريق العمل",
    "خبرة صيانة السيارات",
    "شمال الرياض",
    "رؤية ورسالة",
    "قيم الشركة",
    "إنجازات",
    "شهادات العملاء",
  ],
  openGraph: {
    title: "من نحن - ورشة متنقلة لصيانة السيارات في شمال الرياض",
    description: "تعرف على قصتنا وفريق العمل المتخصص. أكثر من 10 سنوات خبرة في صيانة السيارات بشمال الرياض.",
    url: "https://hassan772.com/about",
  },
  alternates: {
    canonical: "https://hassan772.com/about",
  },
}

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

const teamMembers = [
  {
    name: "أحمد محمد",
    position: "مدير الورشة",
    experience: "15 سنة خبرة",
    specialization: "السيارات الألمانية",
    image: "/placeholder.svg?height=300&width=300&text=أحمد",
  },
  {
    name: "محمد علي",
    position: "فني كهرباء",
    experience: "12 سنة خبرة",
    specialization: "الأنظمة الكهربائية",
    image: "/placeholder.svg?height=300&width=300&text=محمد",
  },
  {
    name: "خالد أحمد",
    position: "فني محركات",
    experience: "10 سنوات خبرة",
    specialization: "إصلاح المحركات",
    image: "/placeholder.svg?height=300&width=300&text=خالد",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A_high-quality_image_representing_%27%D8%B5%D9%8A%D8%A7%D9%86%D8%A9_%D9%85%D8%B1%D8%B3%D9%8A%D8%AF%D8%B3%27._.png-Inj55J7VMd8OND19oilZIZFW7Maqlg.webp')`,
          }}
        >
          <div className="absolute inset-0 gradient-tech"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow-lg">من نحن</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            ورشة متخصصة في صيانة وإصلاح السيارات بخدمة متنقلة في شمال الرياض
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">قصتنا</h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              نحن ورشة متخصصة في صيانة وإصلاح السيارات بخدمة متنقلة في شمال الرياض. نفخر بتقديم خدمات عالية الجودة مع
              فريق من أمهر الفنيين المتخصصين وأحدث المعدات والتقنيات في مجال صيانة السيارات.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              بدأت رحلتنا منذ أكثر من 10 سنوات بهدف تقديم خدمة صيانة السيارات بطريقة مختلفة ومبتكرة. نؤمن بأن العميل
              يستحق الأفضل، لذلك نسعى دائماً لتطوير خدماتنا ومواكبة أحدث التقنيات في عالم السيارات.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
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

          {/* Team Section */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">فريق العمل</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <Card
                  key={index}
                  className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                      {member.name.charAt(0)}
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h4>
                    <p className="text-blue-600 font-semibold mb-1">{member.position}</p>
                    <p className="text-gray-600 text-sm mb-2">{member.experience}</p>
                    <p className="text-gray-500 text-sm">{member.specialization}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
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

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">تواصل معنا اليوم</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            نحن هنا لخدمتك على مدار الساعة. احجز خدمتك الآن واكتشف الفرق
          </p>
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
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-3 space-x-reverse"
            >
              <MessageCircle className="w-6 h-6" />
              <span>واتساب</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />

      {/* Structured Data for About Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "من نحن - ورشة متنقلة لصيانة السيارات",
            description: "تعرف على ورشة متنقلة لصيانة السيارات في شمال الرياض وفريق العمل المتخصص",
            url: "https://hassan772.com/about",
            mainEntity: {
              "@type": "AutoRepair",
              name: "ورشة متنقلة لصيانة السيارات",
              foundingDate: "2014",
              numberOfEmployees: "10-20",
              slogan: "خدمة متنقلة عالية الجودة على مدار الساعة",
            },
          }),
        }}
      />
    </div>
  )
}
