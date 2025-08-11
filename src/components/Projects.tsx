import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  FileText, 
  Bot, 
  Calculator,
  Target,
  Users,
  Layers
} from "lucide-react";

const Projects = () => {
  const projects = [
    {
      icon: Calculator,
      title: "Sistema de Gestión de Cuotas Partes",
      description: "Análisis completo de requisitos para sistema financiero de gestión de cuotas partes cooperativas. Incluye definición de historias de usuario, casos de uso y documentación técnica detallada.",
      role: "Analista de Requisitos",
      duration: "6 meses",
      team: "4 personas",
      responsibilities: [
        "Levantamiento de requisitos funcionales y no funcionales",
        "Creación de 45+ historias de usuario",
        "Definición de criterios de aceptación",
        "Documentación de casos de uso detallados",
        "Validación con stakeholders del negocio"
      ],
      technologies: ["SCRUM", "Jira", "Confluence", "Balsamiq"],
      achievements: [
        "Reducción del 30% en tiempo de desarrollo por claridad en requisitos",
        "100% de aprobación de historias por parte del cliente",
        "Documentación técnica utilizada como referencia para futuros proyectos"
      ]
    },
    {
      icon: Bot,
      title: "Agente Inteligente Namtrik",
      description: "Diseño de experiencia de usuario y análisis de procesos para agente conversacional inteligente. Desarrollo de prototipos interactivos y flujos de conversación optimizados.",
      role: "UX Analyst & Requirements Engineer",
      duration: "4 meses",
      team: "6 personas",
      responsibilities: [
        "Investigación de usuarios y análisis de necesidades",
        "Diseño de flujos conversacionales",
        "Creación de prototipos interactivos en Figma",
        "Análisis y optimización de procesos de IA",
        "Testing de usabilidad y iteración de diseños"
      ],
      technologies: ["Figma", "Miro", "User Journey Mapping", "Prototyping"],
      achievements: [
        "Incremento del 40% en satisfacción del usuario",
        "Reducción del 25% en tiempo promedio de resolución",
        "Prototipo validado con 100+ usuarios beta"
      ]
    },
    {
      icon: FileText,
      title: "Software Contable",
      description: "Análisis de requisitos y modelado de procesos para sistema contable integral. Definición de flujos de trabajo, reglas de negocio y especificaciones técnicas detalladas.",
      role: "Business Analyst",
      duration: "8 meses",
      team: "5 personas",
      responsibilities: [
        "Análisis de procesos contables existentes",
        "Modelado de procesos optimizados con BPMN",
        "Definición de reglas de negocio complejas",
        "Creación de especificaciones funcionales",
        "Coordinación con equipo de desarrollo y QA"
      ],
      technologies: ["BPMN", "Lucidchart", "Azure DevOps", "SQL"],
      achievements: [
        "Automatización del 60% de procesos manuales",
        "Mejora del 35% en precisión de reportes contables",
        "Implementación exitosa en 3 empresas piloto"
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Proyectos <span className="text-gradient">Destacados</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experiencia práctica en análisis de requisitos y gestión de proyectos
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-12">
            {projects.map((project, index) => (
              <Card key={index} className="glass shadow-card hover:glow transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                        <project.icon className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary">{project.role}</Badge>
                          <Badge variant="outline" className="border-primary/30">
                            <Users className="w-3 h-3 mr-1" />
                            {project.team}
                          </Badge>
                          <Badge variant="outline" className="border-primary/30">
                            <Target className="w-3 h-3 mr-1" />
                            {project.duration}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="grid lg:grid-cols-2 gap-6">
                    {/* Responsibilities */}
                    <div>
                      <h4 className="text-lg font-semibold mb-3 flex items-center">
                        <Layers className="w-5 h-5 mr-2 text-primary" />
                        Responsabilidades
                      </h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {project.responsibilities.map((responsibility, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                            {responsibility}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Achievements */}
                    <div>
                      <h4 className="text-lg font-semibold mb-3 flex items-center">
                        <Target className="w-5 h-5 mr-2 text-primary" />
                        Logros Clave
                      </h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {project.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Tecnologías y Herramientas</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Card className="glass shadow-card max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">
                  ¿Tienes un proyecto en mente?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Me encantaría colaborar contigo en tu próximo desafío. 
                  Hablemos sobre cómo puedo ayudarte a transformar ideas en soluciones exitosas.
                </p>
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary-glow shadow-primary"
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Conversemos
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;