import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "أحمد محمد",
    location: "شمال الرياض",
    rating: 5,
    service: "إصلاح المحرك",
    date: "منذ أسبوعين",
    comment:
      "خدمة ممتازة وسريعة! تم إصلاح مشكلة المحرك في سيارتي مرسيدس بكفاءة عالية. الفنيون محترفون والأسعار معقولة. أنصح بشدة بالتعامل معهم.",
    avatar: "/placeholder.svg?height=60&width=60&text=أحمد",
  },
  {
    id: 2,
    name: "سارة العتيبي",
    location: "حي النرجس",
    rating: 5,
    service: "فتح باب السيارة",
    date: "منذ 3 أيام",
    comment:
      "تعطلت سيارتي وأقفلت المفاتيح بالداخل. اتصلت بهم ووصلوا خلال 20 دقيقة وفتحوا الباب بدون أي أضرار. خدمة سريعة ومحترفة جداً.",
    avatar: "/placeholder.svg?height=60&width=60&text=سارة",
  },
  {
    id: 3,
    name: "خالد الشمري",
    location: "حي الياسمين",
    rating: 5,
    service: "صيانة دورية",
    date: "منذ شهر",
    comment:
      "أفضل ورشة تعاملت معها! الصيانة الدورية لسيارتي تويوتا كانت شاملة ومفصلة. تم شرح كل شيء لي بوضوح والسعر كان عادل جداً.",
    avatar: "/placeholder.svg?height=60&width=60&text=خالد",
  },
  {
    id: 4,
    name: "فاطمة الدوسري",
    location: "حي الملقا",
    rating: 5,
    service: "إصلاح الفرامل",
    date: "منذ أسبوع",
    comment:
      "كانت الفرامل تصدر أصوات غريبة. فريق العمل شخص المشكلة بسرعة وأصلحها في نفس اليوم. الآن السيارة تعمل بشكل ممتاز. شكراً لكم!",
    avatar: "/placeholder.svg?height=60&width=60&text=فاطمة",
  },
  {
    id: 5,
    name: "محمد الغامدي",
    location: "حي العليا",
    rating: 5,
    service: "النظام الكهربائي",
    date: "منذ 5 أيام",
    comment:
      "مشكلة كهربائية معقدة في سيارتي BMW تم حلها بخبرة عالية. الفنيون يستخدمون أحدث الأجهزة والتقنيات. خدمة احترافية بكل معنى الكلمة.",
    avatar: "/placeholder.svg?height=60&width=60&text=محمد",
  },
  {
    id: 6,
    name: "نورا القحطاني",
    location: "حي الروضة",
    rating: 5,
    service: "صيانة التكييف",
    date: "منذ 10 أيام",
    comment:
      "مكيف السيارة لم يكن يعمل بكفاءة. تم إصلاحه وتعبئته بغاز جديد. الآن يعمل بشكل ممتاز حتى في الحر الشديد. خدمة رائعة!",
    avatar: "/placeholder.svg?height=60&width=60&text=نورا",
  },
  {
    id: 7,
    name: "عبدالله الحربي",
    location: "حي الصحافة",
    rating: 5,
    service: "تشخيص الكمبيوتر",
    date: "منذ أسبوعين",
    comment:
      "سيارتي كانت تظهر أضواء تحذيرية. تم تشخيص المشكلة بدقة باستخدام أجهزة متطورة وحلها نهائياً. فريق محترف ومتخصص.",
    avatar: "/placeholder.svg?height=60&width=60&text=عبدالله",
  },
  {
    id: 8,
    name: "ريم المطيري",
    location: "حي الورود",
    rating: 5,
    service: "إصلاح التعليق",
    date: "منذ 4 أيام",
    comment:
      "كانت السيارة تهتز أثناء القيادة. تم إصلاح نظام التعليق وضبط زوايا العجلات. الآن القيادة مريحة وسلسة. شكراً للفريق المتميز!",
    avatar: "/placeholder.svg?height=60&width=60&text=ريم",
  },
  {
    id: 9,
    name: "سعد الزهراني",
    location: "حي الفلاح",
    rating: 5,
    service: "خدمة طوارئ",
    date: "منذ يومين",
    comment:
      "تعطلت سيارتي في الطريق ليلاً. اتصلت بهم ووصلوا خلال نصف ساعة وأصلحوا المشكلة في الموقع. خدمة طوارئ حقيقية ومتميزة!",
    avatar: "/placeholder.svg?height=60&width=60&text=سعد",
  },
]

export default function TestimonialsPage() {
  const averageRating = testimonials.reduce((sum, testimonial) => sum + testimonial.rating, 0) / testimonials.length

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">آراء عملائنا</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-8">
            اكتشف ما يقوله عملاؤنا الكرام عن خدماتنا المتميزة
          </p>
          <div className="flex items-center justify-center space-x-4 space-x-reverse">
            <div className="flex items-center space-x-1 space-x-reverse">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-bold">{averageRating.toFixed(1)}</span>
            <span className="text-lg">من أصل 5 نجوم</span>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-8 h-8 text-blue-600 opacity-50" />
                    <div className="flex items-center space-x-1 space-x-reverse">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-6 text-lg">"{testimonial.comment}"</p>

                  <div className="flex items-center space-x-4 space-x-reverse">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                      <div className="flex items-center space-x-2 space-x-reverse mt-1">
                        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                          {testimonial.service}
                        </span>
                        <span className="text-xs text-gray-500">{testimonial.date}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">إحصائيات رضا العملاء</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">نفخر بمستوى الرضا العالي من عملائنا الكرام</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-green-600">98%</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">معدل الرضا</h3>
              <p className="text-gray-600">من عملائنا راضون عن خدماتنا</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">95%</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">عملاء متكررون</h3>
              <p className="text-gray-600">يعودون إلينا مرة أخرى</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-purple-600">4.9</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">التقييم العام</h3>
              <p className="text-gray-600">من أصل 5 نجوم</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-orange-600">100%</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">ضمان الجودة</h3>
              <p className="text-gray-600">على جميع أعمالنا</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">انضم إلى عملائنا الراضين</h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto">
            احجز خدمتك الآن واكتشف لماذا يثق بنا آلاف العملاء في شمال الرياض
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="tel:0552776715"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105"
            >
              اتصل الآن: 0552776715
            </a>
            <a
              href="https://wa.me/966552776715"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105"
            >
              واتساب
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
