"use client"

import { Mail, MapPin, Globe, MessageCircle, PhoneCall } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WHATSAPP_CTA_URL } from "@/lib/whatsapp"

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "contacto@nexusvitaladvisory.com",
    href: "mailto:contacto@nexusvitaladvisory.com"
  },
  {
    icon: Globe,
    title: "Web",
    value: "nexusvitaladvisory.com",
    href: "https://nexusvitaladvisory.com"
  },
  {
    icon: MapPin,
    title: "Ubicación",
    value: "Argentina | LATAM | España",
    href: null
  }
]

export function Contact() {
  return (
    <section id="contacto" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Contacto
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Conecte con Nexus{" "}
            <span className="text-primary">en minutos</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Canal directo para RRHH y Gerencias de Compras. Optimice su inversión en salud y servicios hoy.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="space-y-6 mb-10">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-muted-foreground hover:text-accent transition-colors"
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-muted/50 border border-border">
              <h3 className="font-semibold text-foreground mb-2">Fundador</h3>
              <p className="text-lg text-primary font-medium">
                Patricio Rodriguez Couture de Troismonts
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                25 años liderando operaciones y alianzas estrategicas en Latinoamerica y España.
              </p>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-8 border border-border shadow-sm">
            <h3 className="text-xl font-semibold text-foreground">
              Active una conversacion por WhatsApp
            </h3>
            <p className="mt-3 text-muted-foreground">
              El equipo comercial responde con enfoque operativo, tiempos y propuesta economica segun su vertical.
            </p>

            <div className="mt-8 grid gap-4">
              <Button asChild size="lg" className="w-full justify-between bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                <a href={WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">
                  Contactar asesor ahora
                  <MessageCircle className="h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full justify-between border-primary/20 text-foreground hover:bg-muted">
                <a href={WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">
                  Soy RRHH
                  <PhoneCall className="h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full justify-between border-primary/20 text-foreground hover:bg-muted">
                <a href={WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">
                  Soy Gerencia de Compras
                  <PhoneCall className="h-5 w-5" />
                </a>
              </Button>
            </div>

            <div className="mt-8 rounded-xl border border-border bg-muted/30 p-5">
              <h4 className="font-semibold text-foreground">Respuesta esperada</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>- Primer contacto comercial en minutos.</li>
                <li>- Diagnostico rapido de cobertura o necesidad operativa.</li>
                <li>- Propuesta ajustada por vertical y volumen de operacion.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
