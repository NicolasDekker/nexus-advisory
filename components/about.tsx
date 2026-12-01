import { CheckCircle, HeartPulse, Building2, UtensilsCrossed, Cpu } from "lucide-react"

const features = [
  {
    icon: HeartPulse,
    title: "Salud",
    description: "Emergencias, laboratorios, prótesis y telemedicina",
  },
  {
    icon: Building2,
    title: "Real Estate",
    description: "Activos, ocupación comercial e inversión inmobiliaria",
  },
  {
    icon: UtensilsCrossed,
    title: "Alimentación Industrial",
    description: "Continuidad operativa y seguridad alimentaria",
  },
  {
    icon: Cpu,
    title: "Tecnología",
    description: "Soluciones digitales y transformación empresarial",
  },
]

export function About() {
  return (
    <section id="quienes-somos" className="w-full overflow-hidden bg-navy-dark py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-gold-brand sm:text-sm">
              Quiénes Somos
            </span>
            <h2 className="mt-4 text-balance font-serif text-2xl font-semibold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
              25 años construyendo{" "}
              <span className="text-gold-brand">decisiones rentables</span>
            </h2>
            <p className="mt-5 font-sans text-sm leading-relaxed tracking-wide text-muted-foreground sm:mt-6 sm:text-lg sm:tracking-wider">
              En{" "}
              <strong className="font-semibold text-white">
                Nexus Advisory Group
              </strong>
              , combinamos décadas de experiencia con una visión innovadora para
              transformar empresas en toda Latinoamérica y España.
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed tracking-wide text-muted-foreground sm:text-lg sm:tracking-wider">
              Operamos desde Argentina, llevando soluciones estratégicas a
              sectores de{" "}
              <strong className="font-semibold text-white">
                salud, tecnología Real Estate y Alimentacion Industrial
              </strong>
              . Nuestro enfoque integral nos permite entender las necesidades
              únicas de cada cliente y diseñar estrategias que generan resultados
              medibles para acompañar a empresas.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-brand" />
                <span className="min-w-0 font-sans text-sm tracking-wide text-white sm:text-base sm:tracking-wider">
                  Presencia en Argentina y LATAM 
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-brand" />
                <span className="min-w-0 font-sans text-sm tracking-wide text-white sm:text-base sm:tracking-wider">
                  Equipo multidisciplinario de expertos
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-brand" />
                <span className="min-w-0 font-sans text-sm tracking-wide text-white sm:text-base sm:tracking-wider">
                  Metodologías probadas y resultados garantizados
                </span>
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="min-w-0 rounded-xl border border-yellow-600/20 bg-navy-card p-4 transition-all duration-300 hover:border-gold-brand/50 sm:p-6"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-yellow-600/20 bg-navy-dark sm:mb-4 sm:h-12 sm:w-12">
                  <feature.icon className="h-5 w-5 text-gold-brand sm:h-6 sm:w-6" />
                </div>
                <h3 className="mb-2 font-serif text-sm font-semibold uppercase tracking-wide text-white sm:text-base">
                  {feature.title}
                </h3>
                <p className="font-sans text-xs tracking-wide text-muted-foreground sm:text-sm sm:tracking-wider">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
