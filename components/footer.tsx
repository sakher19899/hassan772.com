import { Phone, MapPin, MessageCircle } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 sm:py-12">
      <div className="w-full px-3 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {/* Company Info */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2 space-x-reverse mb-3 sm:mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">
                <svg className="w-4 sm:w-6 h-4 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm sm:text-lg font-bold">ورشة متنقلة</h3>
                <p className="text-xs text-gray-400">لصيانة السيارات</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed text-xs sm:text-sm">
              ورشة متخصصة في صيانة وإصلاح جميع أنواع السيارات بخدمة متنقلة في شمال الرياض.
            </p>
          </div>

          {/* Services - Compact */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-2 sm:mb-3">خدماتنا</h3>
            <ul className="space-y-1 text-gray-400 text-xs sm:text-sm">
              <li>الصيانة الدورية</li>
              <li>إصلاح المحرك</li>
              <li>النظام الكهربائي</li>
              <li>نظام الفرامل</li>
              <li>خدمات الطوارئ</li>
            </ul>
          </div>

          {/* Car Brands - Compact */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-2 sm:mb-3">العلامات التجارية</h3>
            <ul className="space-y-1 text-gray-400 text-xs sm:text-sm">
              <li>السيارات الألمانية</li>
              <li>السيارات الأوروبية</li>
              <li>السيارات اليابانية</li>
              <li>السيارات الكورية</li>
            </ul>
          </div>

          {/* Contact Info - Compact */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-2 sm:mb-3">اتصل بنا</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 space-x-reverse text-gray-400">
                <Phone className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                <div>
                  <p className="font-medium text-xs sm:text-sm">0552776715</p>
                  <p className="text-xs">متاح 24/7</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse text-gray-400">
                <MapPin className="w-3 sm:w-4 h-3 sm:h-4 text-blue-500" />
                <div>
                  <p className="font-medium text-xs sm:text-sm">شمال الرياض</p>
                  <p className="text-xs">خدمة متنقلة</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Compact */}
        <div className="border-t border-gray-800 mt-4 sm:mt-8 pt-4 sm:pt-6">
          <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:justify-between sm:items-center">
            <div className="text-gray-400 text-xs text-center sm:text-right">
              <p>&copy; 2024 ورشة متنقلة لصيانة السيارات. جميع الحقوق محفوظة.</p>
            </div>
            <div className="flex flex-col space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:space-x-reverse">
              <a
                href="tel:0552776715"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 text-center inline-flex items-center justify-center space-x-1 space-x-reverse"
              >
                <Phone className="w-3 h-3" />
                <span>اتصل الآن</span>
              </a>
              <a
                href="https://wa.me/966552776715"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 text-center inline-flex items-center justify-center space-x-1 space-x-reverse"
              >
                <MessageCircle className="w-3 h-3" />
                <span>واتساب</span>
              </a>
            </div>
          </div>
        </div>

        {/* Sponsor Section */}
        <div className="border-t border-gray-800 mt-3 pt-3">
          <div className="text-center">
            <a
              href="http://sakhrs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 text-xs font-medium transition-colors duration-300"
            >
              برعاية sakhr
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
