import { Button } from "./ui/button";
import { ArrowLeft, Code2, Sparkles } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 -z-10" />
      
      {/* Animated circles */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-700" />

      <div className="container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-6">
          <Sparkles size={16} />
          <span>حلول برمجية مبتكرة</span>
        </div>

        <h1 className="max-w-4xl mx-auto mb-6">
          نحول أفكارك إلى{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            واقع رقمي
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-muted-foreground mb-8">
          شركة isra dev متخصصة في تطوير البرمجيات والحلول الرقمية المتقدمة. 
          نقدم خدمات تطوير تطبيقات الويب والموبايل بأحدث التقنيات والمعايير العالمية
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Button size="lg" onClick={scrollToContact} className="gap-2">
            ابدأ مشروعك الآن
            <ArrowLeft size={18} />
          </Button>
          <Button size="lg" variant="outline" className="gap-2">
            <Code2 size={18} />
            استكشف أعمالنا
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
          <div className="p-6 bg-white/50 backdrop-blur-sm rounded-xl">
            <div className="text-blue-600 mb-2">+50</div>
            <div className="text-muted-foreground">مشروع منجز</div>
          </div>
          <div className="p-6 bg-white/50 backdrop-blur-sm rounded-xl">
            <div className="text-purple-600 mb-2">+30</div>
            <div className="text-muted-foreground">عميل راضٍ</div>
          </div>
          <div className="p-6 bg-white/50 backdrop-blur-sm rounded-xl">
            <div className="text-pink-600 mb-2">5+</div>
            <div className="text-muted-foreground">سنوات خبرة</div>
          </div>
          <div className="p-6 bg-white/50 backdrop-blur-sm rounded-xl">
            <div className="text-indigo-600 mb-2">100%</div>
            <div className="text-muted-foreground">التزام ودقة</div>
          </div>
        </div>
      </div>
    </section>
  );
}
