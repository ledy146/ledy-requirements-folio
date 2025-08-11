import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Instagram,
  MessageCircle,
  Download,
  ExternalLink
} from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "ledy.astudillo@unicauca.edu.co",
      href: "mailto:ledy.astudillo@unicauca.edu.co",
      description: "Respondo dentro de 24 horas"
    },
    {
      icon: Phone,
      label: "Teléfono",
      value: "+57 300 123 4567",
      href: "tel:+573001234567",
      description: "Disponible de 8AM a 6PM"
    },
    {
      icon: MapPin,
      label: "Ubicación",
      value: "Popayán, Cauca, Colombia",
      href: "#",
      description: "Disponible para trabajo remoto"
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      name: "LinkedIn",
      username: "@ledy-astudillo",
      href: "#",
      color: "text-blue-400"
    },
    {
      icon: Github,
      name: "GitHub",
      username: "@ledyastudillo",
      href: "#",
      color: "text-purple-400"
    },
    {
      icon: Instagram,
      name: "Instagram",
      username: "@ledy.astudillo",
      href: "#",
      color: "text-pink-400"
    }
  ];

  const interests = [
    "Análisis de Requisitos",
    "Metodologías Ágiles",
    "UX Research",
    "Product Management",
    "Business Analysis",
    "Process Optimization"
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Conecta <span className="text-gradient">conmigo</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              ¿Buscas un analista de requisitos apasionado? Me encantaría conocer tu proyecto y explorar cómo podemos trabajar juntos.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="glass shadow-card">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6">Información de Contacto</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {contactInfo.map((contact, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <contact.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{contact.label}</h4>
                          <a 
                            href={contact.href}
                            className="text-primary hover:text-primary-glow transition-colors font-medium"
                          >
                            {contact.value}
                          </a>
                          <p className="text-sm text-muted-foreground mt-1">
                            {contact.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Call to Action */}
              <Card className="glass shadow-card">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4">¿Listo para comenzar?</h3>
                  <p className="text-muted-foreground mb-6">
                    Estoy disponible para nuevas oportunidades y proyectos emocionantes. 
                    No dudes en contactarme para discutir cómo puedo contribuir a tu equipo.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      size="lg"
                      className="bg-primary hover:bg-primary-glow shadow-primary"
                      onClick={() => window.open("mailto:ledy.astudillo@unicauca.edu.co", "_blank")}
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Envíame un mensaje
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
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Social Links */}
              <Card className="glass shadow-card">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Sígueme en</h3>
                  <div className="space-y-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors group"
                      >
                        <social.icon className={`h-6 w-6 ${social.color} group-hover:scale-110 transition-transform`} />
                        <div>
                          <div className="font-medium">{social.name}</div>
                          <div className="text-sm text-muted-foreground">{social.username}</div>
                        </div>
                        <ExternalLink className="h-4 w-4 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Interests */}
              <Card className="glass shadow-card">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Áreas de Interés</h3>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((interest, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Status */}
              <Card className="glass shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-3 animate-pulse" />
                  <h3 className="font-semibold mb-2">Disponible para nuevos proyectos</h3>
                  <p className="text-sm text-muted-foreground">
                    Actualmente buscando oportunidades como analista de requisitos
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-16 pt-8 border-t border-border">
            <p className="text-muted-foreground">
              © 2024 Ledy Astudillo. Estudiante de Ingeniería de Sistemas - Universidad del Cauca
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;