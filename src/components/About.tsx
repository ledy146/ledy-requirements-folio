import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  Users, 
  BookOpen, 
  Lightbulb,
  CheckCircle,
  FileText,
  Layers
} from "lucide-react";

const About = () => {
  const strengths = [
    {
      icon: Target,
      title: "Análisis Estratégico",
      description: "Capacidad para identificar y documentar requisitos críticos del negocio."
    },
    {
      icon: Users,
      title: "Comunicación Efectiva",
      description: "Facilito la colaboración entre stakeholders técnicos y de negocio."
    },
    {
      icon: BookOpen,
      title: "Metodologías Ágiles",
      description: "Experta en SCRUM y mejores prácticas de desarrollo iterativo."
    },
    {
      icon: Lightbulb,
      title: "Pensamiento Crítico",
      description: "Enfoque metodológico para resolver problemas complejos."
    }
  ];

  const experience = [
    {
      icon: CheckCircle,
      title: "Sistema de Gestión de Cuotas Partes",
      description: "Análisis de requisitos funcionales y no funcionales para sistema financiero.",
      skills: ["Historias de Usuario", "Casos de Uso", "Documentación Técnica"]
    },
    {
      icon: FileText,
      title: "Agente Inteligente Namtrik",
      description: "Diseño de prototipos y análisis de flujos de usuario para IA conversacional.",
      skills: ["Prototyping", "UX Research", "Análisis de Procesos"]
    },
    {
      icon: Layers,
      title: "Software Contable",
      description: "Definición de requisitos y diagramas de procesos para sistema contable.",
      skills: ["Modelado de Procesos", "Requisitos Funcionales", "Testing"]
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Sobre <span className="text-gradient">mí</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Soy Ledy Astudillo, estudiante de último semestre de Ingeniería de Sistemas 
              en la Universidad del Cauca, Colombia. Me especializo en análisis de requisitos 
              y transformación de necesidades del negocio en soluciones técnicas efectivas.
            </p>
          </div>

          {/* Main Description */}
          <Card className="glass shadow-card mb-16">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Mi enfoque se centra en ser el puente entre el mundo del negocio y la implementación técnica. 
                Me considero una persona organizada, analítica y comprometida con la excelencia en cada proyecto. 
                Mi experiencia en metodologías ágiles, especialmente SCRUM, me permite facilitar procesos 
                eficientes que maximizan el valor entregado.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Actualmente me encuentro finalizando mis estudios y buscando oportunidades para aplicar 
                mis conocimientos en análisis de requisitos, diseño de prototipos y gestión de proyectos 
                en un entorno profesional desafiante.
              </p>
            </CardContent>
          </Card>

          {/* Strengths */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-12">
              Fortalezas <span className="text-gradient">Profesionales</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {strengths.map((strength, index) => (
                <Card key={index} className="glass shadow-card hover:glow transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                      <strength.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold mb-3">{strength.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {strength.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-3xl font-bold text-center mb-12">
              Experiencia en <span className="text-gradient">Proyectos</span>
            </h3>
            <div className="grid lg:grid-cols-3 gap-8">
              {experience.map((project, index) => (
                <Card key={index} className="glass shadow-card hover:glow transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
                      <project.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold mb-3">{project.title}</h4>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;