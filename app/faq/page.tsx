"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, ChevronUp, Phone, MessageCircle } from "lucide-react"

const faqData = [
  {
    category: "الخدمات العامة",
    questions: [
      {
        question: "ما هي المناطق التي تغطونها في الرياض؟",
        answer:
          "نقدم خدماتنا في جميع أنحاء شمال الرياض وضواحيها، بما في ذلك أحياء العليا، الملقا، النرجس، الياسمين، الروضة، الصحافة، والعديد من الأحياء الأخرى. نصل إليك أينما كنت خلال 30-45 دقيقة من الاتصال.",
      },
      {
        question: "هل تقدمون خدمات على مدار الساعة؟",
        answer:
          "نعم، نحن متاحون 24 ساعة في اليوم، 7 أيام في الأسبوع لخدمة الطوارئ وفتح أبواب السيارات. بالنسبة للخدمات الأخرى، ساعات العمل الاعتيادية من 7 صباحاً حتى 10 مساءً.",
      },
      {
        question: "كم تستغرق مدة الوصول إلى موقعي؟",
        answer:
          "نهدف للوصول إليك خلال 30 دقيقة في حالات الطوارئ، و45-60 دقيقة للخدمات العادية، حسب موقعك وحالة المرور. سنقوم بإعلامك بالوقت المتوقع للوصول عند الاتصال.",
      },
      {
        question: "ما هي طرق الدفع المتاحة؟",
        answer:
          "نقبل الدفع نقداً، بالبطاقات البنكية (فيزا/ماستركارد)، والتحويل البنكي. كما نقبل الدفع عبر تطبيقات الدفع الإلكتروني مثل STC Pay وغيرها.",
      },
    ],
  },
  {
    category: "فتح أبواب السيارات",
    questions: [
      {
        question: "هل يمكنكم فتح جميع أنواع السيارات؟",
        answer:
          "نعم، نستطيع فتح جميع أنواع السيارات بما في ذلك السيارات الحديثة المزودة بأنظمة أمان متقدمة. نستخدم تقنيات حديثة وآمنة لا تترك أي أضرار على السيارة.",
      },
      {
        question: "كم يستغرق فتح باب السيارة؟",
        answer:
          "عادة ما يستغرق فتح باب السيارة بين 5-15 دقيقة حسب نوع السيارة ونظام الأمان المستخدم. في بعض الحالات المعقدة قد يستغرق وقتاً أطول قليلاً.",
      },
      {
        question: "هل ستتضرر سيارتي عند فتح الباب؟",
        answer:
          "لا، نحن نستخدم أدوات وتقنيات متخصصة لا تترك أي أضرار على السيارة. فريقنا مدرب ومرخص لهذا النوع من الأعمال ولديه خبرة واسعة في التعامل مع جميع أنواع السيارات.",
      },
      {
        question: "ماذا لو كانت المفاتيح مكسورة داخل القفل؟",
        answer:
          "نقدم خدمة استخراج المفاتيح المكسورة من الأقفال باستخدام أدوات متخصصة. كما يمكننا برمجة مفاتيح جديدة في الموقع للسيارات الحديثة.",
      },
    ],
  },
  {
    category: "الصيانة والإصلاح",
    questions: [
      {
        question: "هل تستخدمون قطع غيار أصلية؟",
        answer:
          "نعم، نحن نستخدم قطع غيار أصلية ومعتمدة من الوكلاء المعتمدين. كما نوفر خيارات قطع غيار بديلة عالية الجودة بأسعار مناسبة حسب رغبة العميل.",
      },
      {
        question: "ما هو الضمان المقدم على الأعمال؟",
        answer:
          "نقدم ضمان شامل لمدة سنة كاملة على جميع الأعمال والقطع المستخدمة. الضمان يشمل العمالة وقطع الغيار، ونقدم خدمة ما بعد البيع المجانية.",
      },
      {
        question: "هل يمكنكم تشخيص أعطال السيارة في الموقع؟",
        answer:
          "نعم، لدينا أجهزة تشخيص متطورة نحملها معنا لتشخيص أعطال السيارة في الموقع. يمكننا تحديد المشكلة وتقديم الحل المناسب فوراً.",
      },
      {
        question: "كم تكلف الصيانة الدورية؟",
        answer:
          "تختلف تكلفة الصيانة الدورية حسب نوع السيارة والخدمات المطلوبة. تبدأ الأسعار من 150 ريال للصيانة الأساسية. سنقدم لك عرض سعر مفصل قبل البدء بالعمل.",
      },
    ],
  },
  {
    category: "الحجز والمواعيد",
    questions: [
      {
        question: "كيف يمكنني حجز موعد؟",
        answer:
          "يمكنك حجز موعد عبر الاتصال على 0552776715 أو عبر الواتساب. كما يمكنك ملء نموذج الحجز في موقعنا وسنتواصل معك لتأكيد الموعد.",
      },
      {
        question: "هل يمكنني إلغاء أو تعديل الموعد؟",
        answer:
          "نعم، يمكنك إلغاء أو تعديل الموعد قبل 24 ساعة من الوقت المحدد دون أي رسوم إضافية. للتعديلات في نفس اليوم، يرجى الاتصال بنا مباشرة.",
      },
      {
        question: "ماذا لو لم تصلوا في الوقت المحدد؟",
        answer:
          "نحن ملتزمون بالمواعيد المحددة. في حالة التأخير لأسباب خارجة عن إرادتنا (مثل الازدحام المروري)، سنقوم بإعلامك فوراً وتقديم خصم على الخدمة كاعتذار.",
      },
    ],
  },
]

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (id: string) => {
    setOpenItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">الأسئلة الشائعة</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            إجابات على أكثر الأسئلة شيوعاً حول خدماتنا
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {faqData.map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-12">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">{category.category}</h2>
                <div className="space-y-4">
                  {category.questions.map((item, itemIndex) => {
                    const itemId = `${categoryIndex}-${itemIndex}`
                    const isOpen = openItems.includes(itemId)

                    return (
                      <Card key={itemIndex} className="border-0 shadow-lg overflow-hidden">
                        <button
                          onClick={() => toggleItem(itemId)}
                          className="w-full text-right p-6 hover:bg-gray-50 transition-colors duration-200"
                        >
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg md:text-xl font-semibold text-gray-800 flex-1">{item.question}</h3>
                            {isOpen ? (
                              <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0 mr-4" />
                            ) : (
                              <ChevronDown className="w-6 h-6 text-blue-600 flex-shrink-0 mr-4" />
                            )}
                          </div>
                        </button>
                        {isOpen && (
                          <CardContent className="px-6 pb-6 pt-0">
                            <div className="border-t border-gray-200 pt-4">
                              <p className="text-gray-700 leading-relaxed text-lg">{item.answer}</p>
                            </div>
                          </CardContent>
                        )}
                      </Card>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">لم تجد إجابة لسؤالك؟</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            تواصل معنا مباشرة وسنكون سعداء للإجابة على جميع استفساراتك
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
    </div>
  )
}
