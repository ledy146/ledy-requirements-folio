import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, Download, MessageCircle } from "lucide-react";
import profileImage from "@/assets/profile-image.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-screen relative overflow-hidden" style={{
      background: 'var(--gradient-dynamic)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 12s ease-in-out infinite'
    }}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
      
      <div className="container mx-auto px-6 pt-32 pb-16 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="relative mb-8">
            <div className="w-40 h-40 rounded-full overflow-hidden glow">
              <img
                src={profileImage}
                alt="Ledy Astudillo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-4 rounded-full border border-primary/20 animate-pulse" />
          </div>

          {/* Status Badge */}
          <Badge variant="secondary" className="mb-6 glass">
            🎓 Último semestre - Ing. Sistemas
          </Badge>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Hola, soy{" "}
            <span className="text-gradient">Ledy Astudillo</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">
            Estudiante de Ingeniería de Sistemas especializada en{" "}
            <span className="text-primary font-semibold">análisis de requisitos</span>.
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl leading-relaxed">
            Apasionada por transformar ideas complejas en soluciones claras y funcionales. 
            Experta en SCRUM, historias de usuario y diseño de prototipos que conectan 
            necesidades del negocio con implementación técnica.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="bg-primary hover:bg-primary-glow shadow-primary text-primary-foreground"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Hablemos
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="border-primary/30 text-primary hover:bg-primary/10"
            >
              <Download className="mr-2 h-5 w-5" />
              Descargar CV
            </Button>
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={() => scrollToSection("about")}
            className="animate-bounce"
          >
            <ChevronDown className="h-8 w-8 text-primary" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;