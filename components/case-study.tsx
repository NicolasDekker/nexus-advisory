import { Ambulance, ShieldCheck, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WHATSAPP_CTA_URL } from "@/lib/whatsapp"

export function CaseStudy() {
  return (
    <section id="caso-exito" className="py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-8 md:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Experiencia en eventos de alta complejidad
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              Caso de Exito: Club Lanus
            </h2>
            <p className="mt-6 text-primary-foreground/80 leading-relaxed">
              Cobertura medica integral con moviles y profesionales para partidos oficiales de AFA
              y CONMEBOL, coordinando recursos en entornos de alta concurrencia.
            </p>
            <p className="mt-4 text-primary-foreground/80 leading-relaxed">
              El impacto fue una operacion segura y con respuesta inmediata para asistentes,
              staff y jugadores, disminuyendo riesgos y mejorando la capacidad de reaccion del evento.
            </p>
            <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
              <a href={WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">
                Quiero esta cobertura para mi organizacion
              </a>
            </Button>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent">
                <Trophy className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">Evento Deportivo Oficial</h3>
              <p className="mt-1 text-sm text-primary-foreground/75">
                Operacion en partidos de competencia nacional e internacional.
              </p>
            </div>
            <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent">
                <Ambulance className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">Cobertura Medica Integral</h3>
              <p className="mt-1 text-sm text-primary-foreground/75">
                Moviles, personal de salud y protocolos de accion inmediata.
              </p>
            </div>
            <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">Impacto Operativo</h3>
              <p className="mt-1 text-sm text-primary-foreground/75">
                Seguridad y respuesta inmediata en contextos de alta concurrencia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
