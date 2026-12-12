import { Phone, MapPin, Clock, Star, MessageCircle, Shield, Award, Zap } from "lucide-react"

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Enhanced Background with multiple layers */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DALL%C2%B7E%202025-03-16%2010.42.40%20-%20A%20mobile%20auto%20repair%20service%20van%20parked%20in%20a%20residential%20area%2C%20with%20a%20mechanic%20working%20on%20a%20luxury%20car%E2%80%99s%20engine.%20The%20scene%20captures%20the%20convenience%20of-dzLLZR49vTMvNYdoGzd1yzdMO94VVC.webp')`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50"></div>

        {/* Simplified animated background elements for mobile */}
        <div className="absolute top-10 left-5 w-16 h-16 sm:w-32 sm:h-32 lg:w-40 lg:h-40 bg-blue-500/10 rounded-full blur-xl animate-float"></div>
        <div
          className="absolute bottom-10 right-5 w-20 h-20 sm:w-40 sm:h-40 lg:w-56 lg:h-56 bg-purple-500/10 rounded-full blur-xl animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      {/* Content - Mobile Optimized */}
      <div className="relative z-10 w-full px-3 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center text-white">
          <div className="animate-fadeInUp">
            {/* Compact Badge for Mobile with Better Colors */}
            <div className="inline-flex items-center space-x-1 sm:space-x-2 space-x-reverse bg-white/20 backdrop-blur-sm border border-yellow-400/60 rounded-full px-3 sm:px-6 py-2 sm:py-3 mb-4 sm:mb-8">
              <Award className="w-3 sm:w-5 h-3 sm:h-5 text-yellow-400" />
              <span className="text-xs sm:text-sm lg:text-base font-bold text-yellow-100">
                الخيار الأول في شمال الرياض
              </span>
              <div className="w-1 sm:w-2 h-1 sm:h-2 bg-green-400 rounded-full animate-scale-pulse"></div>
            </div>

            {/* Mobile-First Typography with Enhanced Colors */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-8 leading-tight">
              <span className="block text-white drop-shadow-2xl">ورشة متنقلة لصيانة السيارات</span>
              <span className="block text-lg sm:text-2xl md:text-3xl lg:text-4xl font-medium mt-2 sm:mt-4 text-yellow-300 drop-shadow-xl">
                في شمال الرياض
              </span>
            </h1>

            <p className="text-sm sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-10 leading-relaxed max-w-4xl mx-auto px-2">
              <span className="block text-gray-100 drop-shadow-lg">خدمة صيانة وإصلاح جميع أنواع السيارات</span>
              <span className="block mt-1 sm:mt-2 text-blue-200 font-semibold text-xs sm:text-base md:text-lg drop-shadow-lg">
                بأعلى معايير الجودة والاحترافية
              </span>
            </p>

            {/* Compact Features Grid for Mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 mb-6 sm:mb-12 px-2">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-6 border border-yellow-400/30">
                <div className="flex items-center justify-center space-x-2 space-x-reverse">
                  <div className="bg-yellow-500/30 p-2 rounded-full">
                    <Clock className="w-4 sm:w-6 h-4 sm:h-6 text-yellow-300" />
                  </div>
                  <div className="text-right">
                    <span className="text-sm sm:text-lg font-bold block text-white">خدمة 24/7</span>
                    <span className="text-xs text-yellow-200">متاحون دائماً</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-6 border border-green-400/30">
                <div className="flex items-center justify-center space-x-2 space-x-reverse">
                  <div className="bg-green-500/30 p-2 rounded-full">
                    <MapPin className="w-4 sm:w-6 h-4 sm:h-6 text-green-300" />
                  </div>
                  <div className="text-right">
                    <span className="text-sm sm:text-lg font-bold block text-white">خدمة متنقلة</span>
                    <span className="text-xs text-green-200">نأتي إليك</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-6 border border-orange-400/30 sm:col-span-1 col-span-1">
                <div className="flex items-center justify-center space-x-2 space-x-reverse">
                  <div className="bg-orange-500/30 p-2 rounded-full">
                    <Shield className="w-4 sm:w-6 h-4 sm:h-6 text-orange-300" />
                  </div>
                  <div className="text-right">
                    <span className="text-sm sm:text-lg font-bold block text-white">ضمان شامل</span>
                    <span className="text-xs text-orange-200">جودة مضمونة</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile-Optimized CTA Buttons */}
            <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:space-x-4 sm:space-x-reverse justify-center items-center mb-6 sm:mb-12 px-3">
              <a
                href="tel:0552776715"
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-6 py-4 text-base sm:text-lg font-bold rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300 inline-flex items-center justify-center space-x-3 space-x-reverse border-2 border-red-400"
              >
                <div className="bg-white/30 p-2 rounded-full">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-xs text-red-100 font-medium">اتصل الآن</div>
                  <div className="text-lg font-bold">0552776715</div>
                </div>
              </a>

              <a
                href="https://wa.me/966552776715"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-6 py-4 text-base sm:text-lg font-bold rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300 inline-flex items-center justify-center space-x-3 space-x-reverse border-2 border-green-400"
              >
                <div className="bg-white/30 p-2 rounded-full">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-xs text-green-100 font-medium">تواصل معنا</div>
                  <div className="text-lg font-bold">عبر الواتساب</div>
                </div>
              </a>
            </div>

            {/* Compact Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-6 text-xs sm:text-sm px-2">
              <div className="flex items-center space-x-1 sm:space-x-2 space-x-reverse bg-white/10 backdrop-blur-sm rounded-full px-3 py-2 border border-yellow-400/40">
                <Star className="w-3 sm:w-4 h-3 sm:h-4 text-yellow-400" />
                <span className="font-semibold text-white">1000+ عميل راضٍ</span>
              </div>
              <div className="flex items-center space-x-1 sm:space-x-2 space-x-reverse bg-white/10 backdrop-blur-sm rounded-full px-3 py-2 border border-blue-400/40">
                <Clock className="w-3 sm:w-4 h-3 sm:h-4 text-blue-400" />
                <span className="font-semibold text-white">خبرة 10+ سنوات</span>
              </div>
              <div className="flex items-center space-x-1 sm:space-x-2 space-x-reverse bg-white/10 backdrop-blur-sm rounded-full px-3 py-2 border border-green-400/40">
                <Zap className="w-3 sm:w-4 h-3 sm:h-4 text-green-400" />
                <span className="font-semibold text-white">استجابة سريعة</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - hidden on mobile */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce-gentle hidden md:block">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}
