import { HeartPulse, Building2, UtensilsCrossed, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: HeartPulse,
    title: "Salud y Servicios Prehospitalarios",
    description: "Vertical prioritaria para organizaciones que requieren cobertura medica operativa, convenios y respuesta inmediata para equipos de trabajo y eventos.",
    highlights: [
      "Intermediacion operativa con prestadores",
      "Cobertura para urgencias, traslados y telemedicina",
      "Modelos capitados y prestacionales para empresas"
    ]
  },
  {
    icon: Building2,
    title: "Bienes Raices",
    description: "Consultoria para locales comerciales e inversionistas que buscan activos con flujo sostenible, mejor ocupacion y decisiones de expansion con menor riesgo.",
    highlights: [
      "Evaluacion de ubicaciones y rentabilidad",
      "Estrategia comercial para ocupacion de locales",
      "Acompañamiento para inversionistas corporativos"
    ]
  },
  {
    icon: UtensilsCrossed,
    title: "Alimentacion Industrial",
    description: "Soluciones para plantas y grandes organizaciones que necesitan continuidad operativa, seguridad alimentaria y eficiencia de costos en escala.",
    highlights: [
      "Diseño de servicio para comedores industriales",
      "Control de calidad y cumplimiento sanitario",
      "Optimizacion de costos y logistica alimentaria"
    ]
  }
]

export function Services() {
  return (
    <section id="servicios" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Motores de Negocio
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Servicios diseñados para decisiones de{" "}
            <span className="text-primary">alto impacto</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Priorizamos verticales rentables para Dueños, Gerentes de Compras y RRHH
            que necesitan ejecucion rapida, control operativo y resultados medibles.
          </p>
        </div>
        
        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group bg-card border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-primary group-hover:bg-accent transition-colors duration-300 flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-foreground/80">
                      <ArrowRight className="w-4 h-4 text-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
