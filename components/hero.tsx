import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { WHATSAPP_CTA_URL } from "@/lib/whatsapp"

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-navy-dark">
      {/* Radial gold/navy glow for depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 35%, rgba(214, 166, 64, 0.18) 0%, rgba(30, 47, 74, 0.35) 40%, rgba(24, 37, 59, 0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gold-brand/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 right-0 h-[360px] w-[360px] rounded-full bg-navy-card/80 blur-[100px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mx-auto w-full max-w-4xl text-center">
          {/* Glassmorphic badge */}
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-yellow-600/30 bg-white/5 px-3 py-2 shadow-[0_0_24px_rgba(214,166,64,0.12)] backdrop-blur-md sm:mb-8 sm:px-4">
            <span className="shrink-0 text-gold-brand" aria-hidden>
              ✦
            </span>
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold-brand sm:text-xs sm:tracking-[0.28em]">
              Argentina &amp; LATAM
            </span>
          </div>

          <h1 className="text-balance font-serif text-3xl font-semibold uppercase leading-[1.15] tracking-wide text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Liderazgo corporativo y{" "}
            <span className="text-gold-brand">asesoría estratégica</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl font-sans text-sm leading-relaxed tracking-wide text-muted-foreground sm:mt-7 sm:text-lg sm:tracking-wider">
            Acompañamos a empresas en{" "}
            <span className="text-white/90">Salud</span>,{" "}
            <span className="text-white/90">Real Estate</span>,{" "}
            <span className="text-white/90">Alimentación Industrial</span>,{" "}
            {/* <span className="text-white/90">Finanzas</span> y{" "} */}
            <span className="text-white/90">Tecnología</span> — con visión
            ejecutiva y ejecución operativa en Argentina y LATAM.
          </p>

          {/* Stats callout */}
          <div className="mx-auto mt-8 inline-flex max-w-full items-center justify-center rounded-xl border border-yellow-600/25 bg-navy-card/80 px-5 py-4 shadow-[0_0_40px_rgba(214,166,64,0.08)] backdrop-blur-sm sm:mt-10 sm:px-6">
            <div className="text-center">
              <p className="font-serif text-3xl font-bold tracking-wide text-gold-brand sm:text-4xl">
                +25
              </p>
              <p className="mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-white sm:text-xs sm:tracking-[0.3em]">
                Años de experiencia
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className="mx-auto mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
            <Button
              asChild
              size="lg"
              className="h-auto w-full whitespace-normal bg-gold-brand px-4 py-3 text-center text-xs font-sans font-semibold uppercase tracking-wide text-navy-dark shadow-[0_0_28px_rgba(214,166,64,0.25)] hover:bg-gold-brand/90 sm:h-12 sm:w-auto sm:px-8 sm:text-sm sm:tracking-widest"
            >
              <a href={WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">
                Agendar Consulta
                <ArrowRight className="ml-1 h-4 w-4 shrink-0" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-auto w-full whitespace-normal border-yellow-600/30 bg-white/5 px-4 py-3 text-center text-xs font-sans font-medium uppercase tracking-wide text-white backdrop-blur-md hover:border-gold-brand/50 hover:bg-navy-card hover:text-gold-brand sm:h-12 sm:w-auto sm:px-8 sm:text-sm sm:tracking-widest"
            >
              <a href="#servicios">Nuestros Servicios</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
