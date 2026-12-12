"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    carType: "",
    service: "",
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
نوع السيارة: ${formData.carType}
نوع الخدمة: ${formData.service}
تفاصيل إضافية: ${formData.message}`

    const whatsappUrl = `https://wa.me/966552776715?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">اتصل بنا</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            نحن هنا لخدمتك على مدار الساعة. تواصل معنا الآن للحصول على خدمة سريعة ومحترفة
          </p>
        </div>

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
          </div>

          {/* Contact Form */}
          <Card className="border-0 shadow-lg rounded-lg">
            <CardHeader className="bg-blue-600 text-white p-6 rounded-t-lg">
              <CardTitle className="text-2xl font-bold">احجز خدمتك الآن</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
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
                    className="w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                    className="w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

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
                    className="w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                    <option value="خدمة طوارئ">خدمة طوارئ</option>
                    <option value="أخرى">أخرى</option>
                  </select>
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
                    className="w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
  )
}
