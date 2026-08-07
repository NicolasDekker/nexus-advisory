import Link from "next/link"
import { Linkedin, Twitter, Instagram } from "lucide-react"
import { BrandLogo } from "@/components/brand-logo"
import { WHATSAPP_CTA_URL } from "@/lib/whatsapp"

const navigation = {
  main: [
    { name: "Quiénes Somos", href: "#quienes-somos" },
    { name: "Servicios", href: "#servicios" },
    { name: "Caso de Éxito", href: "#caso-exito" },
    { name: "Verticales", href: "#areas" },
    { name: "Contacto", href: "#contacto" },
  ],
  social: [
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "Instagram", href: "#", icon: Instagram },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-yellow-600/20 bg-navy-dark">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid w-full grid-cols-1 items-start gap-10 md:grid-cols-3 md:gap-12">
          <div className="min-w-0">
            <BrandLogo size="md" />
            <p className="mt-4 max-w-xs font-sans text-sm tracking-wide text-muted-foreground sm:tracking-wider">
              Nexus Advisory Group. Optimizamos inversión en salud y servicios
              para empresas que exigen resultados operativos.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-sm font-semibold uppercase tracking-widest text-gold-brand">
              Navegación
            </h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm tracking-wider text-muted-foreground transition-colors hover:text-gold-brand"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-sm font-semibold uppercase tracking-widest text-gold-brand">
              Conecta con nosotros
            </h3>
            <p className="mb-4 font-sans text-sm tracking-wider text-muted-foreground">
              contacto@nexusvitaladvisory.com
            </p>
            <a
              href="https://nexusvitaladvisory.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm tracking-wider text-gold-brand transition-colors hover:text-gold-brand/80"
            >
              nexusvitaladvisory.com
            </a>

            <a
              href={WHATSAPP_CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block break-words font-sans text-sm font-medium tracking-wide text-white underline decoration-gold-brand/60 underline-offset-4 transition-colors hover:text-gold-brand sm:tracking-wider"
            >
              WhatsApp: Optimice su inversión en salud y servicios hoy
            </a>

            <div className="mt-6 flex gap-4">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-yellow-600/20 bg-navy-card text-muted-foreground transition-all hover:border-gold-brand hover:bg-gold-brand hover:text-navy-dark"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-yellow-600/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center font-sans text-xs tracking-wide text-muted-foreground/70 sm:text-sm sm:tracking-wider md:text-left">
              {new Date().getFullYear()} Nexus Advisory Group. Todos los derechos
              reservados.
            </p>
            <p className="text-center font-sans text-xs tracking-wide text-muted-foreground/70 sm:text-sm sm:tracking-wider md:text-right">
              Fundador: Patricio Rodriguez Couture de Troismonts
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
