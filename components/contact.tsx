"use client"

import { Mail, MapPin, Globe, MessageCircle, PhoneCall } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WHATSAPP_CTA_URL } from "@/lib/whatsapp"

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "contacto@nexusvitaladvisory.com",
    href: "mailto:contacto@nexusvitaladvisory.com",
  },
  {
    icon: Globe,
    title: "Web",
    value: "nexusvitaladvisory.com",
    href: "https://nexusvitaladvisory.com",
  },
  {
    icon: MapPin,
    title: "Ubicación",
    value: "Argentina | LATAM | España",
    href: null,
  },
]

export function Contact() {
  return (
    <section id="contacto" className="w-full overflow-hidden bg-navy-dark py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-gold-brand sm:text-sm">
            Contacto
          </span>
          <h2 className="mt-4 text-balance font-serif text-2xl font-semibold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
            Conecte con Nexus{" "}
            <span className="text-gold-brand">en minutos</span>
          </h2>
          <p className="mt-5 font-sans text-sm tracking-wide text-muted-foreground sm:mt-6 sm:text-lg sm:tracking-wider">
            Canal directo para RRHH y Gerencias de Compras. Optimice su inversión
            en salud y servicios hoy.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <div className="mb-8 space-y-5 sm:mb-10 sm:space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-yellow-600/20 bg-navy-card sm:h-12 sm:w-12">
                    <item.icon className="h-5 w-5 text-gold-brand sm:h-6 sm:w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-white sm:text-base">
                      {item.title}
                    </h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="break-all font-sans text-sm tracking-wide text-muted-foreground transition-colors hover:text-gold-brand sm:text-base sm:tracking-wider"
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          item.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-sans text-sm tracking-wide text-muted-foreground sm:text-base sm:tracking-wider">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-yellow-600/20 bg-navy-card p-5 sm:p-6">
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-gold-brand sm:text-base">
                Fundador
              </h3>
              <p className="mt-2 break-words font-sans text-base font-medium tracking-wide text-white sm:text-lg sm:tracking-wider">
                Patricio Rodriguez Couture de Troismonts
              </p>
              <p className="mt-2 font-sans text-sm tracking-wide text-muted-foreground sm:tracking-wider">
                25 años liderando operaciones y alianzas estrategicas en
                Latinoamerica y España.
              </p>
            </div>
          </div>

          <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-yellow-600/20 bg-navy-card p-5 sm:p-8">
            <h3 className="font-serif text-lg font-semibold uppercase tracking-wide text-white sm:text-xl">
              Active una conversacion por WhatsApp
            </h3>
            <p className="mt-3 font-sans text-sm tracking-wide text-muted-foreground sm:text-base sm:tracking-wider">
              El equipo comercial responde con enfoque operativo, tiempos y
              propuesta economica segun su vertical.
            </p>

            <div className="mt-6 grid w-full gap-3 sm:mt-8 sm:gap-4">
              <Button
                asChild
                size="lg"
                className="h-auto w-full justify-between whitespace-normal px-4 py-3 text-center text-xs font-sans font-semibold uppercase tracking-wide text-navy-dark bg-gold-brand hover:bg-gold-brand/90 sm:text-sm sm:tracking-wider"
              >
                <a
                  href={WHATSAPP_CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contactar asesor ahora
                  <MessageCircle className="h-5 w-5 shrink-0" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-auto w-full justify-between whitespace-normal px-4 py-3 text-center text-xs font-sans uppercase tracking-wide text-white border-yellow-600/20 hover:bg-navy-dark hover:text-gold-brand sm:text-sm sm:tracking-wider"
              >
                <a
                  href={WHATSAPP_CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Soy RRHH
                  <PhoneCall className="h-5 w-5 shrink-0" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-auto w-full justify-between whitespace-normal px-4 py-3 text-center text-xs font-sans uppercase tracking-wide text-white border-yellow-600/20 hover:bg-navy-dark hover:text-gold-brand sm:text-sm sm:tracking-wider"
              >
                <a
                  href={WHATSAPP_CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Soy Gerencia de Compras
                  <PhoneCall className="h-5 w-5 shrink-0" />
                </a>
              </Button>
            </div>

            <div className="mt-6 rounded-xl border border-yellow-600/20 bg-navy-dark/50 p-4 sm:mt-8 sm:p-5">
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wide text-white sm:text-base">
                Respuesta esperada
              </h4>
              <ul className="mt-3 space-y-2 font-sans text-xs tracking-wide text-muted-foreground sm:text-sm sm:tracking-wider">
                <li>- Primer contacto comercial en minutos.</li>
                <li>- Diagnostico rapido de cobertura o necesidad operativa.</li>
                <li>
                  - Propuesta ajustada por vertical y volumen de operacion.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
