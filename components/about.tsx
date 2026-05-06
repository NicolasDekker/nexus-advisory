import { CheckCircle, MapPin, Building2, Briefcase } from "lucide-react"

const features = [
  {
    icon: Building2,
    title: "Salud",
    description: "Emergencias, laboratorios, prótesis y telemedicina"
  },
  {
    icon: Briefcase,
    title: "Finanzas",
    description: "Seguros, ART y gestión financiera integral"
  },
  {
    icon: CheckCircle,
    title: "Tecnología",
    description: "Soluciones digitales y transformación empresarial"
  },
  {
    icon: MapPin,
    title: "Marketing",
    description: "Posicionamiento y captación de clientes"
  }
]

export function About() {
  return (
    <section id="quienes-somos" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Quiénes Somos
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              25 años construyendo{" "}
              <span className="text-primary">decisiones rentables</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              En <strong className="text-foreground">Nexus Advisory Group</strong>, combinamos 
              décadas de experiencia con una visión innovadora para transformar 
              empresas en toda Latinoamérica y España.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Operamos desde Argentina, llevando soluciones estratégicas a sectores 
              de <strong className="text-foreground">salud, finanzas, tecnología y marketing</strong>. 
              Nuestro enfoque integral nos permite entender las necesidades únicas 
              de cada cliente y diseñar estrategias que generan resultados medibles.
            </p>
            
            {/* Key points */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Presencia en Argentina, LATAM y España</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Equipo multidisciplinario de expertos</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Metodologías probadas y resultados garantizados</span>
              </div>
            </div>
          </div>
          
          {/* Feature cards */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
