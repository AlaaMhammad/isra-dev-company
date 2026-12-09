import { Globe, Smartphone, Code, Palette, Database, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function Services() {
  const services = [
    {
      icon: Globe,
      title: "تطوير مواقع الويب",
      description: "تصميم وتطوير مواقع ويب احترافية وسريعة الاستجابة باستخدام أحدث التقنيات مثل React و Next.js",
      features: ["تصميم متجاوب", "أداء عالي", "SEO محسّن"]
    },
    {
      icon: Smartphone,
      title: "تطبيقات الموبايل",
      description: "تطوير تطبيقات موبايل متقدمة لأنظمة iOS و Android بواجهات مستخدم سلسة وأداء ممتاز",
      features: ["تطبيقات أصلية", "تطبيقات هجينة", "واجهات سلسة"]
    },
    {
      icon: Code,
      title: "تطوير البرمجيات",
      description: "حلول برمجية مخصصة تلبي احتياجات عملك الفريدة مع كود نظيف وموثق جيداً",
      features: ["حلول مخصصة", "كود نظيف", "صيانة مستمرة"]
    },
    {
      icon: Palette,
      title: "تصميم UI/UX",
      description: "تصميم واجهات مستخدم جذابة وتجارب مستخدم مميزة تحقق أهدافك التجارية",
      features: ["تصميم حديث", "تجربة مستخدم", "نماذج تفاعلية"]
    },
    {
      icon: Database,
      title: "قواعد البيانات",
      description: "تصميم وإدارة قواعد بيانات قوية وآمنة تدعم نمو مشروعك",
      features: ["أمان عالي", "أداء محسّن", "نسخ احتياطي"]
    },
    {
      icon: Settings,
      title: "الدعم الفني",
      description: "دعم فني مستمر وصيانة دورية لضمان عمل أنظمتك بكفاءة عالية",
      features: ["دعم 24/7", "تحديثات دورية", "حل سريع"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-4">
            خدماتنا
          </div>
          <h2 className="mb-4">نقدم حلولاً تقنية متكاملة</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            مجموعة شاملة من الخدمات التقنية لتلبية جميع احتياجاتك الرقمية
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <CardHeader>
                  <div className="w-14 h-14 mb-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <Icon className="text-white" size={28} />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
