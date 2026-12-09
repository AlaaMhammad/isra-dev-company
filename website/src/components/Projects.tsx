import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
  const projects = [
    {
      title: "منصة التجارة الإلكترونية",
      description: "منصة متكاملة للتسوق الإلكتروني مع نظام دفع آمن وإدارة متقدمة للمنتجات",
      tags: ["React", "Node.js", "MongoDB"],
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&h=600&fit=crop"
    },
    {
      title: "تطبيق إدارة المشاريع",
      description: "تطبيق لإدارة المشاريع والمهام مع ميزات التعاون الجماعي والتتبع",
      tags: ["React Native", "Firebase", "TypeScript"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop"
    },
    {
      title: "نظام إدارة المحتوى",
      description: "نظام CMS مخصص لإدارة المحتوى بسهولة مع لوحة تحكم متقدمة",
      tags: ["Next.js", "PostgreSQL", "Tailwind"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
    },
    {
      title: "منصة التعليم الإلكتروني",
      description: "منصة تعليمية تفاعلية مع دورات مباشرة واختبارات وشهادات",
      tags: ["React", "WebRTC", "AWS"],
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop"
    },
    {
      title: "تطبيق الحجوزات",
      description: "تطبيق موبايل لحجز الخدمات مع نظام إشعارات وتقييمات",
      tags: ["Flutter", "REST API", "Redis"],
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop"
    },
    {
      title: "لوحة تحليلات البيانات",
      description: "لوحة تحكم تحليلية متقدمة مع رسوم بيانية تفاعلية وتقارير مفصلة",
      tags: ["Vue.js", "D3.js", "GraphQL"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-4">
            أعمالنا
          </div>
          <h2 className="mb-4">مشاريع نفخر بإنجازها</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            مجموعة من المشاريع الناجحة التي قمنا بتطويرها لعملائنا
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden group cursor-pointer">
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
                <ImageWithFallback 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                  <div className="text-white flex items-center gap-2">
                    <span>عرض المشروع</span>
                    <ExternalLink size={16} />
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}