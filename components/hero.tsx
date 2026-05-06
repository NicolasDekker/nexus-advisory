import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Users, Globe } from "lucide-react"
import { WHATSAPP_CTA_URL } from "@/lib/whatsapp"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-primary overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent mb-8">
            <Globe className="w-4 h-4" />
            <span className="text-sm font-medium">Nexus Advisory Group | 25 años de experiencia</span>
          </div>
          
          {/* Main headline */}
          <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl text-balance">
            Optimice su inversión en{" "}
            <span className="text-accent">salud y servicios</span>{" "}
            hoy
          </h1>
          
          <p className="mt-8 text-lg text-primary-foreground/75 max-w-3xl mx-auto">
            Nexus Advisory Group integra estrategia, intermediacion
            operativa y ejecucion para RRHH y Gerencias de Compras en Argentina, LATAM y Espana.
          </p>
          
          {/* CTA buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              asChild 
              size="lg" 
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base px-8"
            >
              <a href={WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">
                Hablar por WhatsApp
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-medium text-base px-8"
            >
              <a href={WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">
                Solicitar asesoramiento
              </a>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/20 mb-3">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <span className="text-3xl font-bold text-primary-foreground">25+</span>
              <span className="text-sm text-primary-foreground/60">Años de experiencia</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/20 mb-3">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <span className="text-3xl font-bold text-primary-foreground">500+</span>
              <span className="text-sm text-primary-foreground/60">Operaciones empresariales asistidas</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/20 mb-3">
                <Globe className="w-6 h-6 text-accent" />
              </div>
              <span className="text-3xl font-bold text-primary-foreground">LATAM</span>
              <span className="text-sm text-primary-foreground/60">y España</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
