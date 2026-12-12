import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Eye, Lock, Phone } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">سياسة الخصوصية</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            نحن ملتزمون بحماية خصوصيتك وبياناتك الشخصية
          </p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-blue-600 text-white">
                <CardTitle className="text-2xl font-bold flex items-center space-x-3 space-x-reverse">
                  <Shield className="w-6 h-6" />
                  <span>مقدمة</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed text-lg">
                  في ورشة متنقلة لصيانة السيارات، نحن ملتزمون بحماية خصوصيتك وضمان أمان بياناتك الشخصية. هذه السياسة
                  توضح كيفية جمعنا واستخدامنا وحمايتنا للمعلومات التي تقدمها لنا عند استخدام خدماتنا. آخر تحديث لهذه
                  السياسة: ديسمبر 2024.
                </p>
              </CardContent>
            </Card>

            {/* Data Collection */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-green-600 text-white">
                <CardTitle className="text-2xl font-bold flex items-center space-x-3 space-x-reverse">
                  <Eye className="w-6 h-6" />
                  <span>المعلومات التي نجمعها</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">المعلومات الشخصية:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>الاسم الكامل</li>
                      <li>رقم الهاتف</li>
                      <li>العنوان أو الموقع</li>
                      <li>عنوان البريد الإلكتروني (إن وجد)</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">معلومات السيارة:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>نوع وموديل السيارة</li>
                      <li>رقم اللوحة</li>
                      <li>تاريخ الصنع</li>
                      <li>تفاصيل الخدمة المطلوبة</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">معلومات الخدمة:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>تاريخ ووقت الخدمة</li>
                      <li>نوع الخدمة المقدمة</li>
                      <li>تكلفة الخدمة</li>
                      <li>ملاحظات الفني</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Usage */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-purple-600 text-white">
                <CardTitle className="text-2xl font-bold flex items-center space-x-3 space-x-reverse">
                  <Lock className="w-6 h-6" />
                  <span>كيفية استخدام المعلومات</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">نستخدم معلوماتك للأغراض التالية:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>تقديم الخدمات المطلوبة وتنفيذها</li>
                      <li>التواصل معك بخصوص الخدمة</li>
                      <li>إرسال تذكيرات بمواعيد الصيانة</li>
                      <li>تحسين جودة خدماتنا</li>
                      <li>إرسال عروض وخصومات خاصة (بموافقتك)</li>
                      <li>الامتثال للمتطلبات القانونية</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Protection */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-red-600 text-white">
                <CardTitle className="text-2xl font-bold flex items-center space-x-3 space-x-reverse">
                  <Shield className="w-6 h-6" />
                  <span>حماية البيانات</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    نتخذ إجراءات أمنية صارمة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو الاستخدام أو الكشف:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>تشفير البيانات الحساسة</li>
                    <li>تقييد الوصول للموظفين المخولين فقط</li>
                    <li>استخدام أنظمة حماية متقدمة</li>
                    <li>النسخ الاحتياطي الآمن للبيانات</li>
                    <li>مراجعة دورية لإجراءات الأمان</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Data Sharing */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-orange-600 text-white">
                <CardTitle className="text-2xl font-bold">مشاركة المعلومات</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    نحن لا نبيع أو نؤجر أو نشارك معلوماتك الشخصية مع أطراف ثالثة إلا في الحالات التالية:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>بموافقتك الصريحة</li>
                    <li>لتقديم الخدمة المطلوبة (مثل موردي قطع الغيار)</li>
                    <li>للامتثال للمتطلبات القانونية</li>
                    <li>لحماية حقوقنا أو سلامة الآخرين</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Your Rights */}
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="bg-indigo-600 text-white">
                <CardTitle className="text-2xl font-bold">حقوقك</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">لديك الحقوق التالية فيما يتعلق ببياناتك الشخصية:</p>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>الحق في الوصول إلى بياناتك</li>
                    <li>الحق في تصحيح البيانات غير الصحيحة</li>
                    <li>الحق في حذف بياناتك</li>
                    <li>الحق في تقييد معالجة البيانات</li>
                    <li>الحق في نقل البيانات</li>
                    <li>الحق في الاعتراض على معالجة البيانات</li>
                  </ul>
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
                    إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه أو ترغب في ممارسة حقوقك، يرجى التواصل معنا:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">الهاتف:</h4>
                      <p className="text-gray-700">0552776715</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">الموقع:</h4>
                      <p className="text-gray-700">شمال الرياض، المملكة العربية السعودية</p>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">
                      <strong>ملاحظة:</strong> قد نقوم بتحديث هذه السياسة من وقت لآخر. سنقوم بإشعارك بأي تغييرات مهمة
                      عبر وسائل الاتصال المتاحة.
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
