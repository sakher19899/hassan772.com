"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Phone, MapPin, Clock, MessageCircle, Menu, X, Zap } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200" : "bg-white shadow-lg"
      }`}
    >
      {/* Top Bar with Better Contrast */}
      <div className="bg-gray-900 text-white py-2 hidden lg:block relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6 space-x-reverse">
              <div className="flex items-center space-x-2 space-x-reverse group cursor-pointer">
                <div className="bg-yellow-500/20 p-2 rounded-full group-hover:bg-yellow-500/30 transition-all duration-300">
                  <Clock className="w-4 h-4 text-yellow-400 group-hover:animate-bounce-gentle" />
                </div>
                <span className="text-white group-hover:text-yellow-300 transition-colors duration-300 font-medium">
                  خدمة 24/7 - متاحون على مدار الساعة
                </span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse group cursor-pointer">
                <div className="bg-green-500/20 p-2 rounded-full group-hover:bg-green-500/30 transition-all duration-300">
                  <MapPin className="w-4 h-4 text-green-400 group-hover:animate-bounce-gentle" />
                </div>
                <span className="text-white group-hover:text-green-300 transition-colors duration-300 font-medium">
                  شمال الرياض وضواحيها
                </span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse group cursor-pointer">
                <div className="bg-blue-500/20 p-2 rounded-full group-hover:bg-blue-500/30 transition-all duration-300">
                  <Zap className="w-4 h-4 text-blue-400 group-hover:animate-bounce-gentle" />
                </div>
                <span className="text-white group-hover:text-blue-300 transition-colors duration-300 font-medium">
                  استجابة خلال 30 دقيقة
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <a
                href="tel:0552776715"
                className="flex items-center space-x-2 space-x-reverse text-white hover:text-green-300 transition-all duration-300 transform hover:scale-105 group bg-green-600 rounded-full px-4 py-2 hover:bg-green-700"
              >
                <Phone className="w-4 h-4 group-hover:animate-bounce-gentle" />
                <span className="font-bold text-base">0552776715</span>
              </a>
              <a
                href="https://wa.me/966552776715"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 space-x-reverse text-white hover:text-green-300 transition-all duration-300 transform hover:scale-105 group bg-blue-600 rounded-full px-4 py-2 hover:bg-blue-700"
              >
                <MessageCircle className="w-4 h-4 group-hover:animate-bounce-gentle" />
                <span className="font-medium">واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header with Clear Colors */}
      <div className="w-full px-3 sm:px-6">
        <div className="flex justify-between items-center py-3 sm:py-4">
          {/* Logo with Better Visibility */}
          <div className="flex items-center space-x-2 space-x-reverse group">
            <div className="relative">
              <div className="bg-blue-600 text-white p-2 sm:p-3 rounded-xl shadow-lg transform group-hover:scale-110 transition-all duration-300">
                <svg className="w-5 sm:w-8 h-5 sm:h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-2 sm:w-3 h-2 sm:h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            <div className="group-hover:transform group-hover:scale-105 transition-all duration-300">
              <h1 className="text-base sm:text-xl font-bold text-gray-900 leading-tight">ورشة متنقلة</h1>
              <p className="text-xs text-gray-600 font-medium hidden sm:block">لصيانة السيارات المتخصصة</p>
            </div>
          </div>

          {/* Desktop Navigation with Clear Colors */}
          <nav className="hidden lg:flex items-center space-x-8 space-x-reverse">
            {[
              { href: "/", label: "الرئيسية" },
              { href: "/about", label: "من نحن" },
              { href: "/services", label: "خدماتنا" },
              { href: "/door-unlock", label: "فتح الأبواب" },
              { href: "/offers", label: "العروض" },
              { href: "/contact", label: "اتصل بنا" },
            ].map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="relative text-gray-800 hover:text-blue-600 font-bold text-base transition-all duration-300 group py-2 px-3 rounded-lg hover:bg-blue-50"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-blue-600 transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
            ))}
          </nav>

          {/* Desktop CTA Buttons with Clear Colors */}
          <div className="hidden lg:flex items-center space-x-3 space-x-reverse">
            <a
              href="tel:0552776715"
              className="group bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center space-x-2 space-x-reverse"
            >
              <Phone className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>اتصل الآن</span>
            </a>
            <a
              href="https://wa.me/966552776715"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center space-x-2 space-x-reverse"
            >
              <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>واتساب</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-all duration-300 group"
            onClick={toggleMenu}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-800 group-hover:text-blue-600" />
            ) : (
              <Menu className="w-6 h-6 text-gray-800 group-hover:text-blue-600" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation with Clear Colors */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-3 border-t border-gray-200 bg-gray-50 rounded-b-lg">
            <nav className="flex flex-col space-y-1">
              {[
                { href: "/", label: "الرئيسية" },
                { href: "/about", label: "من نحن" },
                { href: "/services", label: "خدماتنا" },
                { href: "/door-unlock", label: "فتح الأبواب" },
                { href: "/offers", label: "العروض" },
                { href: "/contact", label: "اتصل بنا" },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-gray-800 hover:text-blue-600 hover:bg-white font-bold transition-all duration-300 py-3 px-4 rounded-lg mx-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}

              {/* Mobile Contact Buttons */}
              <div className="pt-3 border-t border-gray-300 space-y-3 px-2">
                <a
                  href="tel:0552776715"
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-bold text-center transition-all duration-300 block transform hover:scale-105 shadow-lg"
                >
                  اتصل الآن: 0552776715
                </a>
                <a
                  href="https://wa.me/966552776715"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-bold text-center transition-all duration-300 block transform hover:scale-105 shadow-lg"
                >
                  تواصل عبر الواتساب
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
