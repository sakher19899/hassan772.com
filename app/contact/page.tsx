"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, MapPin, Clock, MessageCircle, Navigation } from "lucide-react"

// Note: This metadata would normally be exported, but since this is a client component,
// we'll add it via a separate metadata file or move the metadata to a parent server component
const pageMetadata = {
  title: "اتصل بنا - ورشة متنقلة لصيانة السيارات في شمال الرياض",
  description:
    "تواصل مع ورشة متنقلة لصيانة السيارات في شمال الرياض. خدمة 24/7، استجابة سريعة خلال 30 دقيقة. اتصل الآن: 0552776715 أو راسلنا عبر الواتساب للحصول على خدمة فورية.",
  keywords: [
    "اتصل بنا",
    "تواصل معنا",
    "رقم الهاتف",
    "واتساب",
    "موقع الورشة",
    "شمال الرياض",
    "خدمة طوارئ",
    "حجز موعد",
    "استفسارات",
    "خدمة عملاء",
    "24/7",
  ],
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    carType: "",
    service: "",
    location: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Create WhatsApp message
    const message = `مرحباً، أريد طلب خدمة:
الاسم: ${formData.name}
رقم الهاتف: ${formData.phone}
البريد الإلكتروني: ${formData.email}
نوع السيارة: ${formData.carType}
نوع الخدمة: ${formData.service}
الموقع: ${formData.location}
تفاصيل إضافية: ${formData.message}`

    const whatsappUrl = `https://wa.me/966552776715?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DALL%C2%B7E%202025-03-16%2010.42.40%20-%20A%20mobile%20auto%20repair%20service%20van%20parked%20in%20a%20residential%20area%2C%20with%20a%20mechanic%20working%20on%20a%20luxury%20car%E2%80%99s%20engine.%20The%20scene%20captures%20the%20convenience%20of-dzLLZR49vTMvNYdoGzd1yzdMO94VVC.webp')`,
          }}
        >
          <div className="absolute inset-0 gradient-tech"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow-lg">اتصل بنا</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            نحن هنا لخدمتك على مدار الساعة. تواصل معنا الآن للحصول على خدمة سريعة ومحترفة
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="border-0 shadow-lg rounded-lg">
                <CardHeader className="bg-blue-600 text-white p-6 rounded-t-lg">
                  <CardTitle className="text-2xl font-bold flex items-center space-x-3 space-x-reverse">
                    <Phone className="w-6 h-6 text-white" />
                    <span>معلومات الاتصال</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 p-6">
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <div className="bg-green-100 p-3 rounded-full">
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">رقم الهاتف</h3>
                      <p className="text-gray-600">0552776715</p>
                      <a href="tel:0552776715" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        اتصل الآن
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 space-x-reverse">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <MapPin className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">منطقة الخدمة</h3>
                      <p className="text-gray-600">شمال الرياض وضواحيها</p>
                      <p className="text-blue-600 text-sm font-medium">خدمة متنقلة</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 space-x-reverse">
                    <div className="bg-purple-100 p-3 rounded-full">
                      <Clock className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">ساعات العمل</h3>
                      <p className="text-gray-600">24 ساعة / 7 أيام في الأسبوع</p>
                      <p className="text-purple-600 text-sm font-medium">خدمة طوارئ متاحة</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 space-x-reverse">
                    <div className="bg-orange-100 p-3 rounded-full">
                      <MessageCircle className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">واتساب</h3>
                      <p className="text-gray-600">للاستفسارات السريعة</p>
                      <a
                        href="https://wa.me/966552776715"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-orange-600 hover:text-orange-700 text-sm font-medium"
                      >
                        تواصل عبر الواتساب
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <a
                  href="tel:0552776715"
                  className="group bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-8 rounded-2xl text-center transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl border border-green-400"
                >
                  <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-all duration-300">
                    <Phone className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">اتصال مباشر</h3>
                  <p className="text-green-100 text-sm mb-3">للحالات العاجلة</p>
                  <div className="bg-white/10 rounded-lg py-2 px-4 inline-block">
                    <span className="font-bold text-lg">0552776715</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/966552776715"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white p-8 rounded-2xl text-center transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl border border-blue-400"
                >
                  <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-all duration-300">
                    <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">واتساب</h3>
                  <p className="text-blue-100 text-sm mb-3">للاستفسارات السريعة</p>
                  <div className="bg-white/10 rounded-lg py-2 px-4 inline-block">
                    <span className="font-bold text-lg">تواصل الآن</span>
                  </div>
                </a>
              </div>

              {/* Map Section */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-gray-800 text-white p-6">
                  <CardTitle className="text-xl font-bold flex items-center space-x-3 space-x-reverse">
                    <Navigation className="w-6 h-6" />
                    <span>منطقة الخدمة</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="bg-gray-100 rounded-lg p-8 text-center">
                    <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">شمال الرياض</h3>
                    <p className="text-gray-600 mb-4">نغطي جميع أحياء شمال الرياض وضواحيها</p>
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>• حي العليا</div>
                      <div>• حي الملقا</div>
                      <div>• حي النرجس</div>
                      <div>• حي الياسمين</div>
                      <div>• حي الروضة</div>
                      <div>• حي الصحافة</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="border-0 shadow-lg rounded-lg">
              <CardHeader className="bg-blue-600 text-white p-6 rounded-t-lg">
                <CardTitle className="text-2xl font-bold">احجز خدمتك الآن</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        الاسم الكامل *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="أدخل اسمك الكامل"
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        رقم الهاتف *
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="05xxxxxxxx"
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="example@email.com"
                      className="w-full"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="carType" className="block text-sm font-medium text-gray-700 mb-2">
                        نوع السيارة *
                      </label>
                      <Input
                        id="carType"
                        name="carType"
                        type="text"
                        required
                        value={formData.carType}
                        onChange={handleInputChange}
                        placeholder="مثال: تويوتا كامري 2020"
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                        نوع الخدمة المطلوبة *
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">اختر نوع الخدمة</option>
                        <option value="صيانة دورية">صيانة دورية</option>
                        <option value="إصلاح المحرك">إصلاح المحرك</option>
                        <option value="النظام الكهربائي">النظام الكهربائي</option>
                        <option value="نظام الفرامل">نظام الفرامل</option>
                        <option value="نظام التعليق">نظام التعليق</option>
                        <option value="فتح أبواب السيارة">فتح أبواب السيارة</option>
                        <option value="خدمة طوارئ">خدمة طوارئ</option>
                        <option value="أخرى">أخرى</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                      الموقع *
                    </label>
                    <Input
                      id="location"
                      name="location"
                      type="text"
                      required
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="حي العليا، شارع الملك فهد"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      تفاصيل إضافية
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="اكتب تفاصيل المشكلة أو أي ملاحظات إضافية..."
                      rows={4}
                      className="w-full"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 text-lg font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
                  >
                    إرسال الطلب عبر الواتساب
                  </Button>

                  <p className="text-sm text-gray-600 text-center mt-4">سيتم توجيهك إلى الواتساب لإكمال الطلب</p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />

      {/* Structured Data for Contact Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "اتصل بنا - ورشة متنقلة لصيانة السيارات",
            description: "تواصل مع ورشة متنقلة لصيانة السيارات في شمال الرياض",
            url: "https://hassan772.com/contact",
            mainEntity: {
              "@type": "AutoRepair",
              name: "ورشة متنقلة لصيانة السيارات",
              telephone: "+966552776715",
              address: {
                "@type": "PostalAddress",
                addressLocality: "الرياض",
                addressRegion: "شمال الرياض",
                addressCountry: "SA",
              },
              openingHours: "Mo-Su 00:00-23:59",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+966552776715",
                contactType: "customer service",
                availableLanguage: "ar",
                hoursAvailable: "Mo-Su 00:00-23:59",
              },
            },
          }),
        }}
      />
    </div>
  )
}
