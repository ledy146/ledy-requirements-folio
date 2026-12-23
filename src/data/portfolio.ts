// Todo el contenido del sitio sale de la hoja de vida. Para actualizarlo, edita este archivo.
import {
  Award, BadgeCheck, Boxes, ClipboardCheck, Cloud, Ear, FileSpreadsheet, FileText, FlaskConical,
  GraduationCap, Handshake, Headset, Layers, LayoutTemplate, ListChecks, MapPin, MessagesSquare,
  Microscope, MousePointerClick, NotebookPen, PanelsTopLeft, PencilRuler, RefreshCw, Ruler,
  Shapes, ShieldCheck, StickyNote, Target, Ticket, Workflow, Wrench, type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Ledy Astudillo",
  fullName: "Ledy Mayerly Astudillo Calderón",
  role: "Analista de Ingeniería de Software",
  statement:
    "Traduzco metas del negocio en especificaciones claras para los equipos de desarrollo.",
  location: "Popayán, Colombia",
  email: "ledy152016@gmail.com",
  linkedin: "https://linkedin.com/in/ledyastudillo",
  linkedinLabel: "in/ledyastudillo",
  cv: "/docs/Ledy-Astudillo-CV.pdf",
};

export const navItems = [
  { label: "Inicio", id: "inicio" },
  { label: "Sobre mí", id: "sobre-mi" },
  { label: "Habilidades", id: "habilidades" },
  { label: "Proyectos", id: "proyectos" },
  { label: "Trayectoria", id: "trayectoria" },
  { label: "Contacto", id: "contacto" },
];

/** Nodos del diagrama de la portada. x / y son porcentajes dentro de la figura. */
export const practices: { name: string; detail: string; icon: LucideIcon; x: number; y: number }[] = [
  { name: "Elicitar", detail: "Levanto y analizo las necesidades del cliente.", icon: Ear, x: 21, y: 14 },
  { name: "Especificar", detail: "Escribo requerimientos e historias de usuario con criterios de aceptación.", icon: FileText, x: 10, y: 50 },
  { name: "Modelar", detail: "Represento procesos y sistemas con UML, BPMN y Modelo C4.", icon: Workflow, x: 21, y: 86 },
  { name: "Prototipar", detail: "Diseño interfaces y prototipos funcionales según las reglas de negocio.", icon: LayoutTemplate, x: 79, y: 14 },
  { name: "Probar", detail: "Especifico casos de prueba por épicas de desarrollo.", icon: FlaskConical, x: 90, y: 50 },
  { name: "Medir", detail: "Defino métricas con el enfoque Goal-Question-Metric.", icon: Ruler, x: 79, y: 86 },
];

export const about = [
  "Soy Ingeniera de Sistemas de la Universidad del Cauca. Me enfoco en analizar las necesidades del cliente, definir requerimientos y diseñar soluciones tecnológicas que aporten al desarrollo funcional del producto.",
  "He trabajado en proyectos reales con usuarios institucionales y de producto: desde la elicitación y las historias de usuario hasta el modelado y los prototipos de interfaz.",
  "Trabajo bajo Scrum y complemento mi perfil con formación en calidad y pruebas de software.",
];

export const strengths: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Handshake, title: "Del negocio al equipo", detail: "Convierto metas del negocio en especificaciones claras." },
  { icon: Shapes, title: "Modelado visual", detail: "Represento procesos y sistemas con UML, BPMN y Modelo C4." },
  { icon: RefreshCw, title: "Trabajo ágil", detail: "Product Backlog, Sprint Planning, DoR y DoD." },
  { icon: ShieldCheck, title: "Mirada de calidad", detail: "Formación en calidad y pruebas de software." },
];

export const facts: { icon: LucideIcon; value: string; label: string }[] = [
  { icon: GraduationCap, value: "UniCauca", label: "Ingeniera de Sistemas" },
  { icon: Workflow, value: "3", label: "Roles de análisis" },
  { icon: Award, value: "5", label: "Certificaciones y cursos" },
  { icon: MapPin, value: "Popayán", label: "Colombia" },
];

export const skillAreas = ["Análisis", "Modelado", "Prototipado", "Calidad", "Gestión"] as const;
export type SkillArea = (typeof skillAreas)[number];

export const skills: { name: string; area: SkillArea; icon: LucideIcon }[] = [
  { name: "Necesidades del cliente", area: "Análisis", icon: MessagesSquare },
  { name: "Elicitación de requisitos", area: "Análisis", icon: Ear },
  { name: "Especificación de requisitos", area: "Análisis", icon: FileText },
  { name: "Historias de usuario (INVEST)", area: "Análisis", icon: NotebookPen },
  { name: "Criterios de aceptación", area: "Análisis", icon: ListChecks },
  { name: "UML", area: "Modelado", icon: Shapes },
  { name: "BPMN en Bizagi", area: "Modelado", icon: Workflow },
  { name: "Modelo C4", area: "Modelado", icon: Boxes },
  { name: "Enfoque GQM", area: "Modelado", icon: Target },
  { name: "Wireframes y UI/UX", area: "Prototipado", icon: PanelsTopLeft },
  { name: "Prototipos funcionales", area: "Prototipado", icon: MousePointerClick },
  { name: "Miro", area: "Prototipado", icon: StickyNote },
  { name: "Draw.io / Lucidchart", area: "Prototipado", icon: PencilRuler },
  { name: "Modelos de calidad", area: "Calidad", icon: BadgeCheck },
  { name: "Gestión de pruebas", area: "Calidad", icon: FlaskConical },
  { name: "Casos de prueba", area: "Calidad", icon: ClipboardCheck },
  { name: "Aseguramiento de calidad", area: "Calidad", icon: ShieldCheck },
  { name: "Scrum", area: "Gestión", icon: RefreshCw },
  { name: "Product Backlog", area: "Gestión", icon: Layers },
  { name: "Gestión de tickets", area: "Gestión", icon: Ticket },
  { name: "Google Workspace", area: "Gestión", icon: Cloud },
  { name: "MS Office", area: "Gestión", icon: FileSpreadsheet },
];

export const languages = [
  { name: "Español", level: "nativo" },
  { name: "Inglés", level: "intermedio" },
];

export type FigureKind = "bpmn" | "c4" | "gqm" | "scrum";

export const projects: {
  title: string;
  figure: FigureKind;
  role: string;
  organization: string;
  period: string;
  points: string[];
  tags: string[];
}[] = [
  {
    title: "Automatizador de Pruebas",
    figure: "bpmn",
    role: "Analista de Requerimientos",
    organization: "Namtrik Development",
    period: "Feb – Jun 2025",
    points: [
      "Elicitación y análisis de necesidades y requerimientos para una herramienta de automatización de pruebas.",
      "Modelado del proceso general del sistema y del modelo conceptual del producto.",
      "Prototipos de interfaz y casos de prueba por épicas.",
    ],
    tags: ["Bizagi", "BPMN", "UI/UX", "Casos de prueba"],
  },
  {
    title: "Gestión de cuotas partes por cobrar",
    figure: "c4",
    role: "Analista Funcional y de Sistemas",
    organization: "Oficina de Pensiones, Universidad del Cauca",
    period: "Feb – Jun 2025",
    points: [
      "Levantamiento y especificación de requerimientos funcionales del sistema web.",
      "Arquitectura de información con el Modelo C4.",
      "Prototipos alineados con las reglas de negocio y el área usuaria.",
    ],
    tags: ["Modelo C4", "Requerimientos", "Prototipos"],
  },
  {
    title: "Métricas de colaboración en Scrum",
    figure: "gqm",
    role: "Analista de Procesos y Métricas Ágiles",
    organization: "Universidad del Cauca",
    period: "Feb – Jun 2025",
    points: [
      "Métricas GQM para evaluar la colaboración en la Daily y la Sprint Review.",
      "Indicadores como FIE, TREC-P e ICCDS, con simulación de escenarios.",
      "Modelado de la revisión y la retrospectiva de Sprint en Bizagi.",
    ],
    tags: ["GQM", "BPMN", "Bizagi"],
  },
  {
    title: "Simulación de un proyecto Scrum",
    figure: "scrum",
    role: "Analista de Procesos y Métricas Ágiles",
    organization: "Universidad del Cauca",
    period: "Feb – Jun 2025",
    points: [
      "Construcción del Product Backlog con historias de usuario.",
      "Sprint Planning y seguimiento de impedimentos.",
      "Criterios de Definition of Ready (DoR) y Definition of Done (DoD).",
    ],
    tags: ["Scrum", "Historias de usuario", "DoR / DoD"],
  },
];

export const timeline: {
  icon: LucideIcon;
  kind: string;
  title: string;
  organization: string;
  period: string;
  points: string[];
}[] = [
  {
    icon: Wrench,
    kind: "Experiencia",
    title: "Monitora de Mantenimiento",
    organization: "División Administrativa y de Servicios, Universidad del Cauca",
    period: "Oct – Dic 2026",
    points: [
      "Catastro físico: levantamiento de datos y hojas de vida de equipos.",
      "Apoyo al Plan de Mantenimiento Preventivo, gestión de archivo y atención al cliente.",
    ],
  },
  {
    icon: Headset,
    kind: "Experiencia",
    title: "Monitora de Servicios TIC",
    organization: "Universidad del Cauca",
    period: "Oct – Dic 2025",
    points: [
      "Gestión y seguimiento de tickets de incidencias y requerimientos.",
      "Administración de cuentas, soporte en credenciales y atención directa a usuarios.",
    ],
  },
  {
    icon: Microscope,
    kind: "Investigación",
    title: "Investigadora principal: deuda de documentación en CI/CD",
    organization: "Universidad del Cauca",
    period: "Mayo 2025 – 2026",
    points: ["Trabajo de grado aprobado."],
  },
  {
    icon: GraduationCap,
    kind: "Educación",
    title: "Ingeniera de Sistemas",
    organization: "Universidad del Cauca",
    period: "2019 – 2026",
    points: [],
  },
];

export const certifications: { icon: LucideIcon; name: string; issuer: string; date: string }[] = [
  { icon: RefreshCw, name: "Aplicación del Marco de Trabajo Scrum para Proyectos de Desarrollo de Software", issuer: "SENA, 48 h", date: "Oct 2026" },
  { icon: BadgeCheck, name: "Modelos de Calidad de Software", issuer: "SENA, 40 h", date: "Sep 2026" },
  { icon: ShieldCheck, name: "Calidad en el Desarrollo de Software", issuer: "SENA, 40 h", date: "Ago 2026" },
  { icon: FlaskConical, name: "Manejo de Pruebas de Software", issuer: "SENA, 40 h", date: "Jul 2026" },
  { icon: Award, name: "Scrum Fundamentals Certified (SFC™)", issuer: "SCRUMstudy", date: "Mayo 2025" },
];
