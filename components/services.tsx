import {
  HeartPulse,
  Building2,
  UtensilsCrossed,
  Landmark,
  Cpu,
} from "lucide-react"

const sectors = [
  {
    icon: HeartPulse,
    title: "Salud",
    description:
      "Cobertura médica operativa, convenios empresariales y respuesta inmediata para equipos, eventos y organizaciones.",
  },
  {
    icon: Building2,
    title: "Real Estate",
    description:
      "Estrategia de activos, ocupación comercial e inversión inmobiliaria con foco en rentabilidad sostenible.",
  },
  {
    icon: UtensilsCrossed,
    title: "Alimentación Industrial",
    description:
      "Continuidad operativa, seguridad alimentaria y eficiencia de costos para plantas y grandes organizaciones.",
  },
  {
    icon: Landmark,
    title: "Finanzas",
    description:
      "Asesoría en seguros, ART y gestión financiera integral para proteger y potenciar el capital empresarial.",
  },
  {
    icon: Cpu,
    title: "Tecnología",
    description:
      "Transformación digital y soluciones tecnológicas alineadas a la operación y al crecimiento del negocio.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="relative w-full overflow-hidden bg-navy-dark py-16 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-brand/40 to-transparent"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-gold-brand">
            Sectores
          </span>
          <h2 className="mt-4 text-balance font-serif text-2xl font-semibold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
            Verticales de{" "}
            <span className="text-gold-brand">alto impacto</span>
          </h2>
          <p className="mt-5 font-sans text-sm tracking-wide text-muted-foreground sm:text-lg sm:tracking-wider">
            Cinco industrias donde convertimos visión estratégica en resultados
            operativos medibles.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
          {sectors.map((sector) => (
            <article
              key={sector.title}
              className="group relative flex min-w-0 flex-col rounded-2xl border border-yellow-600/20 bg-navy-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold-brand/50 hover:shadow-[0_0_40px_rgba(214,166,64,0.15)] sm:p-6"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-600/20 bg-navy-dark transition-all duration-300 group-hover:border-gold-brand/60 group-hover:bg-gold-brand/10 group-hover:shadow-[0_0_20px_rgba(214,166,64,0.2)] sm:mb-5 sm:h-12 sm:w-12">
                <sector.icon className="h-5 w-5 text-gold-brand sm:h-6 sm:w-6" />
              </div>
              <h3 className="font-serif text-base font-semibold uppercase tracking-wide text-white transition-colors group-hover:text-gold-brand sm:text-lg">
                {sector.title}
              </h3>
              <p className="mt-3 flex-1 font-sans text-sm leading-relaxed tracking-wide text-muted-foreground">
                {sector.description}
              </p>
              <div
                aria-hidden
                className="mt-5 h-px w-10 bg-gold-brand/40 transition-all duration-300 group-hover:w-16 group-hover:bg-gold-brand"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
