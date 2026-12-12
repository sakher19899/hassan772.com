"use client"

import { useState, useEffect } from "react"
import { Phone, MessageCircle, X, Headphones } from "lucide-react"

export default function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-center space-y-4">
      {/* Floating Action Buttons */}
      <div
        className={`flex flex-col space-y-3 transition-all duration-500 transform ${
          isExpanded ? "translate-y-0 opacity-100 scale-100" : "translate-y-8 opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/966552776715"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 animate-bounce"
          style={{ animationDelay: "0.5s", animationDuration: "2s" }}
        >
          <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
          <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            تواصل عبر الواتساب
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 translate-x-full border-4 border-transparent border-r-gray-900"></div>
          </div>
          <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
        </a>

        {/* Phone Button */}
        <a
          href="tel:0552776715"
          className="group relative bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 animate-bounce"
          style={{ animationDelay: "1s", animationDuration: "2s" }}
        >
          <Phone className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
          <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            اتصل الآن: 0552776715
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 translate-x-full border-4 border-transparent border-r-gray-900"></div>
          </div>
          <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
        </a>
      </div>

      {/* Main Toggle Button */}
      <button
        onClick={toggleExpanded}
        className={`group relative bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 ${
          isExpanded ? "rotate-45" : "rotate-0"
        }`}
      >
        {isExpanded ? (
          <X className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
        ) : (
          <Headphones className="w-6 h-6 group-hover:scale-110 transition-transform duration-300 animate-pulse" />
        )}
        <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          {isExpanded ? "إغلاق" : "خدمة العملاء"}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 translate-x-full border-4 border-transparent border-r-gray-900"></div>
        </div>

        {/* Ripple Effect */}
        <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>

        {/* Pulsing Ring */}
        <div className="absolute inset-0 border-2 border-red-300 rounded-full animate-ping opacity-75"></div>
      </button>

      {/* Background Overlay when Expanded */}
      {isExpanded && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10" onClick={() => setIsExpanded(false)}></div>
      )}
    </div>
  )
}
