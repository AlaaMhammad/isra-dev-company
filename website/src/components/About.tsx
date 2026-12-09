import { Target, Users, Award, Zap } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export function About() {
  const values = [
    {
      icon: Target,
      title: "الدقة والاحترافية",
      description: "نلتزم بأعلى معايير الجودة في كل مشروع نعمل عليه",
      color: "text-blue-600"
    },
    {
      icon: Users,
      title: "فريق متخصص",
      description: "فريق من المطورين والمصممين ذوي الخبرة والكفاءة العالية",
      color: "text-purple-600"
    },
    {
      icon: Award,
      title: "حلول مبتكرة",
      description: "نستخدم أحدث التقنيات لتقديم حلول مبتكرة وفعالة",
      color: "text-pink-600"
    },
    {
      icon: Zap,
      title: "تنفيذ سريع",
      description: "نلتزم بالمواعيد ونسلم المشاريع في الوقت المحدد",
      color: "text-indigo-600"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-4">
            من نحن
          </div>
          <h2 className="mb-4">نبني المستقبل الرقمي معاً</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            isra dev هي شركة رائدة في مجال تطوير البرمجيات، نساعد الشركات والأفراد على تحقيق 
            أهدافهم الرقمية من خلال حلول تقنية متطورة ومبتكرة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full flex items-center justify-center">
                    <Icon className={value.color} size={32} />
                  </div>
                  <h3 className="mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
