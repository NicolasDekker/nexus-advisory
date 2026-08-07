import { Ambulance, ShieldCheck, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WHATSAPP_CTA_URL } from "@/lib/whatsapp"

export function CaseStudy() {
  return (
    <section id="caso-exito" className="w-full overflow-hidden bg-navy-dark py-16 text-white sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-yellow-600/20 bg-navy-card p-5 sm:gap-10 sm:rounded-3xl sm:p-8 md:grid-cols-2 md:p-12">
          <div className="min-w-0 w-full">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-gold-brand sm:text-sm">
              Experiencia en eventos de alta complejidad
            </p>
            <h2 className="mt-4 text-balance font-serif text-2xl font-semibold uppercase tracking-wide sm:text-3xl md:text-4xl">
              Caso de Exito:{" "}
              <span className="text-gold-brand">Club Lanus</span>
            </h2>
            <p className="mt-5 font-sans text-sm leading-relaxed tracking-wide text-muted-foreground sm:mt-6 sm:text-base sm:tracking-wider">
              Cobertura medica integral con moviles y profesionales para partidos
              oficiales de AFA y CONMEBOL, coordinando recursos en entornos de
              alta concurrencia.
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed tracking-wide text-muted-foreground sm:text-base sm:tracking-wider">
              El impacto fue una operacion segura y con respuesta inmediata para
              asistentes, staff y jugadores, disminuyendo riesgos y mejorando la
              capacidad de reaccion del evento.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-6 h-auto w-full whitespace-normal px-4 py-3 text-center text-xs font-sans font-semibold uppercase tracking-wide text-navy-dark bg-gold-brand hover:bg-gold-brand/90 sm:mt-8 sm:text-sm sm:tracking-wider"
            >
              <a href={WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">
                Quiero esta cobertura para mi organizacion
              </a>
            </Button>
          </div>

          <div className="grid w-full min-w-0 gap-3 sm:gap-4">
            <div className="w-full min-w-0 rounded-2xl border border-yellow-600/20 bg-navy-dark/50 p-4 sm:p-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-yellow-600/20 bg-navy-card text-gold-brand">
                <Trophy className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wide sm:text-base">
                Evento Deportivo Oficial
              </h3>
              <p className="mt-1 font-sans text-xs tracking-wide text-muted-foreground sm:text-sm sm:tracking-wider">
                Operacion en partidos de competencia nacional e internacional.
              </p>
            </div>
            <div className="w-full min-w-0 rounded-2xl border border-yellow-600/20 bg-navy-dark/50 p-4 sm:p-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-yellow-600/20 bg-navy-card text-gold-brand">
                <Ambulance className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wide sm:text-base">
                Cobertura Medica Integral
              </h3>
              <p className="mt-1 font-sans text-xs tracking-wide text-muted-foreground sm:text-sm sm:tracking-wider">
                Moviles, personal de salud y protocolos de accion inmediata.
              </p>
            </div>
            <div className="w-full min-w-0 rounded-2xl border border-yellow-600/20 bg-navy-dark/50 p-4 sm:p-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-yellow-600/20 bg-navy-card text-gold-brand">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wide sm:text-base">
                Impacto Operativo
              </h3>
              <p className="mt-1 font-sans text-xs tracking-wide text-muted-foreground sm:text-sm sm:tracking-wider">
                Seguridad y respuesta inmediata en contextos de alta concurrencia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
