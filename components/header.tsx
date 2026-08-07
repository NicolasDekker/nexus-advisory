"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BrandLogo } from "@/components/brand-logo"

const navigation = [
  { name: "Quiénes Somos", href: "#quienes-somos" },
  { name: "Servicios", href: "#servicios" },
  { name: "Caso de Éxito", href: "#caso-exito" },
  { name: "Verticales", href: "#areas" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 left-0 right-0 z-[70] border-b border-yellow-600/20 bg-navy-dark/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-8">
        <div className="flex min-w-0">
          <BrandLogo size="md" />
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2.5 text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Abrir menú</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="hidden lg:flex lg:items-center lg:gap-x-8 xl:gap-x-10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="whitespace-nowrap font-sans text-sm font-medium uppercase tracking-wider text-white/75 transition-colors hover:text-gold-brand"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:justify-self-end">
          <Button
            asChild
            className="border border-gold-brand bg-gold-brand px-6 font-sans text-sm font-semibold uppercase tracking-widest text-navy-dark hover:bg-transparent hover:text-gold-brand"
          >
            <Link href="#contacto">Contacto</Link>
          </Button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 z-50 bg-navy-dark/80 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto border-l border-yellow-600/20 bg-navy-card px-6 py-6 sm:max-w-sm">
            <div className="flex items-center justify-between">
              <BrandLogo size="sm" />
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Cerrar menú</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-yellow-600/20">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 font-sans text-base font-medium uppercase tracking-wider text-white transition-colors hover:bg-navy-dark hover:text-gold-brand"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <div className="py-6">
                  <Button
                    asChild
                    className="w-full border border-gold-brand bg-gold-brand font-sans font-semibold uppercase tracking-widest text-navy-dark hover:bg-transparent hover:text-gold-brand"
                  >
                    <Link
                      href="#contacto"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Contacto
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
