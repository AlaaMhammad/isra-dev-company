import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white">ID</span>
            </div>
            <span className="text-xl">isra dev</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("home")} className="hover:text-blue-600 transition-colors">
              الرئيسية
            </button>
            <button onClick={() => scrollToSection("about")} className="hover:text-blue-600 transition-colors">
              من نحن
            </button>
            <button onClick={() => scrollToSection("services")} className="hover:text-blue-600 transition-colors">
              الخدمات
            </button>
            <button onClick={() => scrollToSection("projects")} className="hover:text-blue-600 transition-colors">
              المشاريع
            </button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-blue-600 transition-colors">
              تواصل معنا
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection("home")} className="hover:text-blue-600 transition-colors text-right">
              الرئيسية
            </button>
            <button onClick={() => scrollToSection("about")} className="hover:text-blue-600 transition-colors text-right">
              من نحن
            </button>
            <button onClick={() => scrollToSection("services")} className="hover:text-blue-600 transition-colors text-right">
              الخدمات
            </button>
            <button onClick={() => scrollToSection("projects")} className="hover:text-blue-600 transition-colors text-right">
              المشاريع
            </button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-blue-600 transition-colors text-right">
              تواصل معنا
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
