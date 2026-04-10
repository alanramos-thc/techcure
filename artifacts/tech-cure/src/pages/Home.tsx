import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Wifi,
  Monitor,
  ShoppingCart,
  Camera,
  Server,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Check,
  Star,
  ArrowRight,
  Laptop,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const FadeIn = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const { toast } = useToast();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Servicios", id: "servicios" },
    { name: "Casos Reales", id: "portafolio" },
    { name: "Nosotros", id: "nosotros" },
    { name: "Contacto", id: "contacto" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 800));
    setSending(false);
    toast({
      title: "¡Mensaje enviado!",
      description: "Nos pondremos en contacto contigo a la brevedad.",
    });
    setFormData({ name: "", company: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-white">
      {/* Navigation */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            <button
              className="flex items-center group"
              onClick={() => scrollTo("inicio")}
            >
              <div className="w-10 h-10 bg-primary text-white flex items-center justify-center rounded-lg mr-3 shadow-lg group-hover:bg-accent transition-colors duration-300">
                <Shield size={22} />
              </div>
              <div className="text-left">
                <p className={`text-xl font-bold tracking-tight leading-none ${isScrolled ? "text-primary" : "text-white"}`}>
                  TECH CURE
                </p>
                <p className={`text-[0.6rem] uppercase tracking-widest font-semibold ${isScrolled ? "text-accent" : "text-teal-200"}`}>
                  IT Solutions
                </p>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.id)}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    isScrolled ? "text-slate-700" : "text-slate-200"
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <Button
                onClick={() => scrollTo("contacto")}
                className={
                  isScrolled
                    ? "bg-primary hover:bg-primary/90 text-white shadow-md"
                    : "bg-white text-primary hover:bg-white/90 shadow-md"
                }
              >
                Solicitar Cotización
              </Button>
            </nav>

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menú"
            >
              {mobileMenuOpen ? (
                <X size={28} className={isScrolled ? "text-primary" : "text-white"} />
              ) : (
                <Menu size={28} className={isScrolled ? "text-primary" : "text-white"} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b absolute top-full left-0 w-full overflow-hidden shadow-xl"
            >
              <div className="flex flex-col py-4 px-6 space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => { scrollTo(link.id); setMobileMenuOpen(false); }}
                    className="text-left text-base font-medium text-slate-700 py-3 border-b border-slate-100"
                  >
                    {link.name}
                  </button>
                ))}
                <Button
                  onClick={() => { scrollTo("contacto"); setMobileMenuOpen(false); }}
                  className="w-full mt-2"
                >
                  Solicitar Cotización
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero */}
        <section id="inicio" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent z-10" />
            <img
              src="/images/techcure-hero.png"
              alt="Infraestructura IT"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-20">
            <div className="max-w-3xl">
              <FadeIn>
                <Badge className="bg-accent/20 text-accent hover:bg-accent/30 border-accent/30 mb-6 py-1.5 px-4 text-sm font-medium">
                  Expertos en Infraestructura IT
                </Badge>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                  Tu único punto de contacto para{" "}
                  <span className="text-accent">toda tu tecnología</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.2}>
                <p className="text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
                  No solo vendemos equipos. Diseñamos, instalamos, configuramos y mantenemos
                  todo el ecosistema tecnológico de tu empresa. Confiabilidad absoluta para
                  que te enfoques en tu negocio.
                </p>
              </FadeIn>

              <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white px-8 h-14 text-base shadow-lg shadow-accent/25"
                  onClick={() => scrollTo("servicios")}
                >
                  Explorar Servicios <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-white/20 hover:bg-white/20 h-14 px-8 text-base backdrop-blur-sm"
                  onClick={() => scrollTo("contacto")}
                >
                  Contactar a un Experto
                </Button>
              </FadeIn>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[100px] fill-background">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.3,200.75,108Z" />
            </svg>
          </div>
        </section>

        {/* Trust Highlights */}
        <section className="py-12 bg-background border-b border-slate-200">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
              <FadeIn className="px-4 py-4 md:py-0">
                <div className="mx-auto w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mb-4">
                  <Check className="text-primary w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Cobertura 360°</h3>
                <p className="text-slate-600 text-sm">Desde la venta de equipos hasta la instalación, configuración y soporte continuo.</p>
              </FadeIn>
              <FadeIn delay={0.1} className="px-4 py-4 md:py-0">
                <div className="mx-auto w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Server className="text-accent w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Marcas Líderes</h3>
                <p className="text-slate-600 text-sm">Trabajamos con el mejor hardware: Hikvision, Dahua, Cisco, Ubiquiti y más.</p>
              </FadeIn>
              <FadeIn delay={0.2} className="px-4 py-4 md:py-0">
                <div className="mx-auto w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mb-4">
                  <Star className="text-primary w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Soporte Especializado</h3>
                <p className="text-slate-600 text-sm">Técnicos certificados listos para resolver cualquier desafío IT.</p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="servicios" className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <FadeIn>
                <Badge className="bg-primary/10 text-primary mb-4 py-1.5 px-4 text-sm hover:bg-primary/20 border-0">
                  Nuestras Especialidades
                </Badge>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
                  Soluciones IT Integrales
                </h2>
                <p className="text-lg text-slate-600">
                  Cubrimos absolutamente todas las necesidades tecnológicas de tu empresa. Un solo proveedor, responsabilidad total.
                </p>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* CCTV */}
              <FadeIn>
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col group">
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    <img
                      src="/images/techcure-cctv.png"
                      alt="Instalación CCTV"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 z-20 w-12 h-12 bg-white rounded-lg shadow-md flex items-center justify-center">
                      <Camera className="text-primary w-6 h-6" />
                    </div>
                  </div>
                  <CardContent className="p-8 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                      CCTV y Videovigilancia
                    </h3>
                    <p className="text-slate-600 mb-6 flex-grow">
                      Venta, instalación y mantenimiento de sistemas de seguridad. Cámaras IP y analógicas, NVR/DVR y monitoreo remoto. Protegemos tu hogar, negocio o industria.
                    </p>
                    <div className="mt-auto">
                      <p className="text-sm font-bold text-slate-900 mb-3">Marcas principales:</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {["Hikvision", "Dahua", "Tiandy"].map((b) => (
                          <Badge key={b} variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">{b}</Badge>
                        ))}
                      </div>
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors" onClick={() => scrollTo("contacto")}>
                        Cotizar Sistema
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>

              {/* Networking */}
              <FadeIn delay={0.1}>
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col group">
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    <img
                      src="/images/techcure-network.png"
                      alt="Infraestructura de Red"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 z-20 w-12 h-12 bg-white rounded-lg shadow-md flex items-center justify-center">
                      <Wifi className="text-primary w-6 h-6" />
                    </div>
                  </div>
                  <CardContent className="p-8 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                      Redes y Conectividad
                    </h3>
                    <p className="text-slate-600 mb-6 flex-grow">
                      Diseño e implementación de redes empresariales y domésticas robustas. Routers, switches, access points, VLANs, optimización y troubleshooting.
                    </p>
                    <div className="mt-auto">
                      <p className="text-sm font-bold text-slate-900 mb-3">Especialidades:</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {["Cableado Estructurado", "WiFi Empresarial", "Seguridad Perimetral"].map((s) => (
                          <Badge key={s} variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">{s}</Badge>
                        ))}
                      </div>
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors" onClick={() => scrollTo("contacto")}>
                        Auditar mi Red
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>

              {/* Tech Support */}
              <FadeIn delay={0.15}>
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col group">
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    <img
                      src="/images/techcure-repair.png"
                      alt="Soporte Técnico"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 z-20 w-12 h-12 bg-white rounded-lg shadow-md flex items-center justify-center">
                      <Monitor className="text-primary w-6 h-6" />
                    </div>
                  </div>
                  <CardContent className="p-8 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                      Soporte Técnico
                    </h3>
                    <p className="text-slate-600 mb-6 flex-grow">
                      Mantenimiento preventivo y correctivo para mantener tus equipos operativos. Computadoras, Laptops, Impresoras. Diagnóstico, limpieza profunda y upgrades.
                    </p>
                    <div className="mt-auto">
                      <p className="text-sm font-bold text-slate-900 mb-3">Servicios:</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {["Reparación Hardware", "Optimización SO", "Respaldo de Datos"].map((s) => (
                          <Badge key={s} variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">{s}</Badge>
                        ))}
                      </div>
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors" onClick={() => scrollTo("contacto")}>
                        Solicitar Soporte
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>

              {/* Tech Sales */}
              <FadeIn delay={0.25}>
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col group bg-primary text-white relative">
                  <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                    <ShoppingCart className="w-48 h-48" />
                  </div>
                  <CardContent className="p-8 flex-grow flex flex-col relative z-10">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-6">
                      <Laptop className="text-white w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Venta de Tecnología</h3>
                    <p className="text-white/80 mb-6 flex-grow text-lg">
                      No compres a ciegas. Asesoría personalizada según la necesidad real de tu empresa. Equipos de alto rendimiento, switches, gateways, periféricos y accesorios.
                    </p>
                    <div className="mt-auto">
                      <ul className="space-y-3 mb-8">
                        {["Hardware Empresarial", "Licenciamiento de Software", "Componentes de Red"].map((item) => (
                          <li key={item} className="flex items-center text-white/90">
                            <Check className="w-5 h-5 text-accent mr-3 shrink-0" /> {item}
                          </li>
                        ))}
                      </ul>
                      <Button className="w-full bg-accent hover:bg-accent/90 text-white border-0" onClick={() => scrollTo("contacto")}>
                        Consultar Catálogo
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portafolio" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <FadeIn className="max-w-2xl">
                <Badge className="bg-accent/10 text-accent mb-4 py-1.5 px-4 text-sm hover:bg-accent/20 border-0">
                  Portafolio
                </Badge>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Casos Reales</h2>
                <p className="text-lg text-slate-600">
                  Nuestra experiencia en acción. Proyectos implementados con éxito para empresas de diversos sectores.
                </p>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Renovación Centro de Datos",
                  client: "Sector Logístico",
                  image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
                  desc: "Cableado estructurado y migración de servidores sin downtime.",
                },
                {
                  title: "Seguridad Perimetral",
                  client: "Planta Industrial",
                  image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&q=80",
                  desc: "Instalación de 48 cámaras IP PTZ con centro de monitoreo.",
                },
                {
                  title: "Red Inalámbrica Alta Densidad",
                  client: "Colegio Privado",
                  image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80",
                  desc: "Cobertura WiFi para 1200 usuarios concurrentes con portal cautivo.",
                },
                {
                  title: "Mantenimiento Flota IT",
                  client: "Estudio de Arquitectura",
                  image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&q=80",
                  desc: "Upgrade de hardware (SSD/RAM) en 30 workstations de diseño.",
                },
              ].map((project, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-xl h-64 mb-4">
                      <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                        <span className="text-white font-medium border border-white px-4 py-2 rounded-full text-sm">
                          Ver Detalles
                        </span>
                      </div>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="px-1">
                      <span className="text-accent text-xs font-bold uppercase tracking-wider mb-1 block">
                        {project.client}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 text-sm">{project.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* About Us */}
        <section id="nosotros" className="py-24 bg-slate-900 text-white relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-1/2 h-full opacity-10 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80')" }}
          />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <FadeIn>
                <Badge className="bg-white/10 text-white mb-6 py-1.5 px-4 text-sm hover:bg-white/20 border-0">
                  Sobre TECH CURE
                </Badge>
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                  Expertos en quienes puedes confiar tu infraestructura.
                </h2>
                <div className="space-y-5 text-slate-300 text-lg">
                  <p>
                    Nacimos con una premisa simple: la tecnología debe impulsar los negocios, no frenarlos. En TECH CURE entendemos que cuando la red cae o una cámara falla, tu negocio se detiene.
                  </p>
                  <p>
                    Nuestro enfoque es <strong className="text-white">preventivo y resolutivo</strong>. Ofrecemos soluciones confiables, escalables y respaldadas por una amplia experiencia técnica en el mercado latinoamericano.
                  </p>
                  <p>No somos solo proveedores; somos tus aliados tecnológicos estratégicos.</p>
                </div>

                <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-white/10">
                  <div>
                    <h4 className="text-4xl font-black text-accent mb-2">+10</h4>
                    <p className="text-sm text-slate-400 font-medium uppercase tracking-wide">Años de Experiencia</p>
                  </div>
                  <div>
                    <h4 className="text-4xl font-black text-accent mb-2">500+</h4>
                    <p className="text-sm text-slate-400 font-medium uppercase tracking-wide">Proyectos Exitosos</p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2} className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1573164713988-8665fc963095?w=500&q=80"
                    alt="Equipo Técnico"
                    className="rounded-xl w-full h-64 object-cover mt-8 shadow-2xl"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1563770660941-20978e870e26?w=500&q=80"
                    alt="Consultoría IT"
                    className="rounded-xl w-full h-80 object-cover shadow-2xl"
                  />
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary p-6 rounded-2xl shadow-xl text-center border border-white/10">
                  <Shield className="w-12 h-12 text-accent mx-auto mb-3" />
                  <h4 className="font-bold text-xl text-white">Garantía Total</h4>
                  <p className="text-sm text-white/70 mt-1">En todos nuestros servicios</p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contacto" className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
              {/* Info panel */}
              <div className="md:w-2/5 bg-primary text-white p-10 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent rounded-full blur-3xl opacity-20 translate-x-1/3 -translate-y-1/3" />

                <div className="relative z-10">
                  <h3 className="text-3xl font-bold mb-2">Hablemos</h3>
                  <p className="text-white/70 mb-12">
                    ¿Tienes un proyecto en mente o necesitas soporte urgente? Contáctanos hoy mismo.
                  </p>

                  <div className="space-y-8">
                    {[
                      { icon: Phone, label: "Teléfono", value: "+1 234 567 8900" },
                      { icon: Mail, label: "Email", value: "info@techcure.com" },
                      { icon: MapPin, label: "Ubicación", value: "Centro Empresarial IT\nLatinoamérica" },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex items-start">
                        <div className="bg-white/10 p-3 rounded-lg mr-4 shrink-0">
                          <Icon className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-white/50 uppercase tracking-wide mb-1">{label}</p>
                          <p className="text-base font-medium whitespace-pre-line">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-16 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="h-px bg-white/20 flex-grow" />
                    <span className="text-xs font-medium text-white/40">Síguenos</span>
                    <div className="h-px bg-white/20 flex-grow" />
                  </div>
                  <div className="flex justify-center gap-4 mt-5">
                    {["in", "fb", "ig"].map((s) => (
                      <div key={s} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors cursor-pointer">
                        <span className="text-xs font-bold">{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="md:w-3/5 p-10 md:p-12">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Envíanos un mensaje</h3>

                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700">Nombre Completo</label>
                      <Input
                        placeholder="Juan Pérez"
                        className="bg-slate-50 border-slate-200 h-12"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700">Empresa (Opcional)</label>
                      <Input
                        placeholder="Tu Empresa S.A."
                        className="bg-slate-50 border-slate-200 h-12"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700">Correo Electrónico</label>
                      <Input
                        type="email"
                        placeholder="juan@ejemplo.com"
                        className="bg-slate-50 border-slate-200 h-12"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700">Teléfono</label>
                      <Input
                        type="tel"
                        placeholder="+1 234 567 890"
                        className="bg-slate-50 border-slate-200 h-12"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">¿En qué podemos ayudarte?</label>
                    <Textarea
                      placeholder="Describe tu requerimiento (CCTV, Redes, Soporte, etc.)"
                      className="bg-slate-50 border-slate-200 min-h-[120px] resize-none"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white h-14 text-base font-semibold"
                    disabled={sending}
                  >
                    {sending ? "Enviando..." : "Enviar Mensaje"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary text-white flex items-center justify-center rounded mr-2">
                <Shield size={16} />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">TECH CURE</span>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm">
              {[
                { name: "Inicio", id: "inicio" },
                { name: "Servicios", id: "servicios" },
                { name: "Casos Reales", id: "portafolio" },
                { name: "Nosotros", id: "nosotros" },
                { name: "Contacto", id: "contacto" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="hover:text-white transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm gap-2">
            <p>&copy; {new Date().getFullYear()} TECH CURE IT Solutions. Todos los derechos reservados.</p>
            <p>Diseñado por Alan</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a
        href="https://wa.me/12345678900"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-[0_0_20px_rgba(37,211,102,0.5)] transition-all duration-300 flex items-center justify-center group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={26} className="group-hover:animate-pulse" />
      </a>
    </div>
  );
}
