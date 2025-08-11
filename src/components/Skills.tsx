import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  FileText, 
  Layers, 
  Target,
  Workflow,
  PenTool,
  Database,
  GitBranch
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Target,
      title: "Análisis de Requisitos",
      skills: [
        { name: "Historias de Usuario", level: 95 },
        { name: "Casos de Uso", level: 90 },
        { name: "Análisis Funcional", level: 92 },
        { name: "Requisitos No Funcionales", level: 85 }
      ]
    },
    {
      icon: Users,
      title: "Metodologías Ágiles",
      skills: [
        { name: "SCRUM", level: 95 },
        { name: "Sprint Planning", level: 90 },
        { name: "Backlog Management", level: 88 },
        { name: "Retrospectivas", level: 85 }
      ]
    },
    {
      icon: PenTool,
      title: "Diseño y Prototipado",
      skills: [
        { name: "Wireframing", level: 88 },
        { name: "Mockups", level: 85 },
        { name: "User Journey", level: 90 },
        { name: "Flujos de Usuario", level: 92 }
      ]
    },
    {
      icon: Workflow,
      title: "Modelado de Procesos",
      skills: [
        { name: "Diagramas de Flujo", level: 90 },
        { name: "BPMN", level: 85 },
        { name: "Mapeo de Procesos", level: 88 },
        { name: "Análisis de Procesos", level: 92 }
      ]
    }
  ];

  const tools = [
    { name: "Jira", category: "Gestión" },
    { name: "Confluence", category: "Documentación" },
    { name: "Figma", category: "Prototipado" },
    { name: "Miro", category: "Colaboración" },
    { name: "Lucidchart", category: "Diagramas" },
    { name: "Azure DevOps", category: "ALM" },
    { name: "Balsamiq", category: "Wireframes" },
    { name: "PlantUML", category: "Diagramas UML" },
    { name: "Draw.io", category: "Diagramas" },
    { name: "Notion", category: "Documentación" }
  ];

  const methodologies = [
    { name: "SCRUM", icon: Users },
    { name: "Design Thinking", icon: PenTool },
    { name: "User-Centered Design", icon: Target },
    { name: "BDD", icon: FileText },
    { name: "Lean UX", icon: Layers },
    { name: "Agile Testing", icon: GitBranch }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Habilidades <span className="text-gradient">Técnicas</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Competencias especializadas en análisis de requisitos y metodologías ágiles
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <Card key={index} className="glass shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mr-4">
                      <category.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                  </div>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tools & Technologies */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-12">
              Herramientas y <span className="text-gradient">Tecnologías</span>
            </h3>
            <Card className="glass shadow-card">
              <CardContent className="p-8">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {tools.map((tool, index) => (
                    <div key={index} className="text-center p-4 rounded-lg hover:bg-primary/5 transition-colors">
                      <div className="text-lg font-semibold mb-1">{tool.name}</div>
                      <Badge variant="secondary" className="text-xs">
                        {tool.category}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Methodologies */}
          <div>
            <h3 className="text-3xl font-bold text-center mb-12">
              Metodologías y <span className="text-gradient">Frameworks</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {methodologies.map((methodology, index) => (
                <Card key={index} className="glass shadow-card hover:glow transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                      <methodology.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="text-sm font-semibold">{methodology.name}</h4>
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

export default Skills;