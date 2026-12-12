import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, AlertTriangle, CheckCircle, Phone } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">شروط الخدمة</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            الشروط والأحكام الخاصة باستخدام خدماتنا
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-blue-600 text-white">
                <CardTitle className="text-2xl font-bold flex items-center space-x-3 space-x-reverse">
                  <FileText className="w-6 h-6" />
                  <span>مقدمة</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed text-lg">
                  مرحباً بك في ورشة متنقلة لصيانة السيارات. باستخدامك لخدماتنا، فإنك توافق على الالتزام بهذه الشروط
                  والأحكام. يرجى قراءة هذه الشروط بعناية قبل استخدام خدماتنا. إذا كنت لا توافق على أي من هذه الشروط،
                  يرجى عدم استخدام خدماتنا. آخر تحديث: ديسمبر 2024.
                </p>
              </CardContent>
            </Card>

            {/* Service Terms */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-green-600 text-white">
                <CardTitle className="text-2xl font-bold flex items-center space-x-3 space-x-reverse">
                  <CheckCircle className="w-6 h-6" />
                  <span>شروط الخدمة</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">الحجز والمواعيد:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>يجب حجز المواعيد مسبقاً عبر الهاتف أو الواتساب</li>
                      <li>يمكن إلغاء أو تعديل الموعد قبل 24 ساعة دون رسوم</li>
                      <li>في حالة عدم الحضور دون إشعار، قد تطبق رسوم إضافية</li>
                      <li>نحتفظ بالحق في إعادة جدولة المواعيد في حالات الطوارئ</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">الدفع:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>الدفع مستحق عند إتمام الخدمة</li>
                      <li>نقبل الدفع نقداً أو بالبطاقات البنكية</li>
                      <li>الأسعار المعلنة شاملة ضريبة القيمة المضافة</li>
                      <li>قد تختلف الأسعار حسب نوع السيارة ومدى تعقيد العمل</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Warranty */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-purple-600 text-white">
                <CardTitle className="text-2xl font-bold">الضمان والمسؤولية</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">الضمان:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>نقدم ضمان سنة كاملة على جميع الأعمال والقطع</li>
                      <li>الضمان لا يشمل الأضرار الناتجة عن سوء الاستخدام</li>
                      <li>يجب الاحتفاظ بفاتورة الخدمة لتفعيل الضمان</li>
                      <li>الضمان ساري في منطقة شمال الرياض فقط</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">المسؤولية:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>نحن مسؤولون عن جودة العمل المنجز فقط</li>
                      <li>لا نتحمل مسؤولية الأعطال الموجودة مسبقاً</li>
                      <li>العميل مسؤول عن توفير معلومات دقيقة عن السيارة</li>
                      <li>نحتفظ بالحق في رفض الخدمة في حالات معينة</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Limitations */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-red-600 text-white">
                <CardTitle className="text-2xl font-bold flex items-center space-x-3 space-x-reverse">
                  <AlertTriangle className="w-6 h-6" />
                  <span>القيود والاستثناءات</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">قيود الخدمة:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>الخدمة متاحة في شمال الرياض وضواحيها فقط</li>
                      <li>بعض الخدمات قد تتطلب نقل السيارة لورشة متخصصة</li>
                      <li>لا نقدم خدمات للسيارات المعدلة بشكل غير قانوني</li>
                      <li>قد نرفض الخدمة في حالة عدم توفر قطع الغيار</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">استثناءات المسؤولية:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>الأضرار الناتجة عن القوة القاهرة</li>
                      <li>الأعطال الموجودة مسبقاً وغير المكتشفة</li>
                      <li>الأضرار الناتجة عن عدم اتباع تعليمات الصيانة</li>
                      <li>فقدان أو سرقة المتعلقات الشخصية من السيارة</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Responsibilities */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-orange-600 text-white">
                <CardTitle className="text-2xl font-bold">مسؤوليات العميل</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>توفير معلومات دقيقة وكاملة عن السيارة والمشكلة</li>
                    <li>إزالة المتعلقات الشخصية من السيارة قبل الخدمة</li>
                    <li>التأكد من وجود وقود كافٍ في السيارة للاختبار</li>
                    <li>توفير مفاتيح السيارة وأي أكواد أمان مطلوبة</li>
                    <li>الحضور في الوقت المحدد أو إشعارنا بأي تأخير</li>
                    <li>دفع المبلغ المستحق عند إتمام الخدمة</li>
                    <li>اتباع تعليمات الصيانة والعناية بالسيارة</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Changes to Terms */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-indigo-600 text-white">
                <CardTitle className="text-2xl font-bold">تعديل الشروط</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعار العملاء بأي تغييرات مهمة عبر وسائل
                    الاتصال المتاحة. استمرارك في استخدام خدماتنا بعد التعديل يعني موافقتك على الشروط الجديدة.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gray-800 text-white">
                <CardTitle className="text-2xl font-bold flex items-center space-x-3 space-x-reverse">
                  <Phone className="w-6 h-6" />
                  <span>التواصل معنا</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    إذا كان لديك أي أسئلة حول هذه الشروط والأحكام، يرجى التواصل معنا:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">الهاتف:</h4>
                      <p className="text-gray-700">0552776715</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">الواتساب:</h4>
                      <p className="text-gray-700">0552776715</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">منطقة الخدمة:</h4>
                      <p className="text-gray-700">شمال الرياض وضواحيها</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">ساعات العمل:</h4>
                      <p className="text-gray-700">24/7 للطوارئ</p>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">
                      <strong>تاريخ السريان:</strong> هذه الشروط والأحكام سارية اعتباراً من ديسمبر 2024 وتنطبق على جميع
                      الخدمات المقدمة من ورشة متنقلة لصيانة السيارات.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
