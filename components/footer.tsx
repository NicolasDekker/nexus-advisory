import Link from "next/link"
import Image from "next/image"
import { Linkedin, Twitter, Instagram } from "lucide-react"
import { WHATSAPP_CTA_URL } from "@/lib/whatsapp"

const navigation = {
  main: [
    { name: "Quiénes Somos", href: "#quienes-somos" },
    { name: "Servicios", href: "#servicios" },
    { name: "Caso de Éxito", href: "#caso-exito" },
    { name: "Verticales", href: "#areas" },
    { name: "Contacto", href: "#contacto" }
  ],
  social: [
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "Instagram", href: "#", icon: Instagram }
  ]
}

export function Footer() {
  return (
    <footer className="bg-primary">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo-consulting.jpeg"
                  alt="Nexus Advisory Group"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-md object-contain"
                />
                <span className="text-xl font-bold tracking-tight text-primary-foreground">
                  Nexus Advisory Group
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/60 max-w-xs">
              Nexus Advisory Group. Optimizamos inversion en salud y servicios para
              empresas que exigen resultados operativos.
            </p>
          </div>
          
          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-primary-foreground mb-4">
              Navegación
            </h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-sm text-primary-foreground/60 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact & Social */}
          <div>
            <h3 className="text-sm font-semibold text-primary-foreground mb-4">
              Conecta con nosotros
            </h3>
            <p className="text-sm text-primary-foreground/60 mb-4">
              contacto@nexusvitaladvisory.com
            </p>
            <a 
              href="https://nexusvitaladvisory.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-accent hover:text-accent/80 transition-colors"
            >
              nexusvitaladvisory.com
            </a>

            <a
              href={WHATSAPP_CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-primary-foreground underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors"
            >
              WhatsApp: Optimice su inversión en salud y servicios hoy
            </a>
            
            <div className="flex gap-4 mt-6">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-accent hover:text-accent-foreground transition-all"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/40">
              {new Date().getFullYear()} Nexus Advisory Group. Todos los derechos reservados.
            </p>
            <p className="text-sm text-primary-foreground/40">
              Fundador: Patricio Rodriguez Couture de Troismonts
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
