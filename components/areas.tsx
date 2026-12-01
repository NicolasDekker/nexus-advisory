"use client"

import { useState } from "react"
import {
  Heart,
  Shield,
  Radio,
  Stethoscope,
  TestTube,
  Bone,
  Pill,
  Video,
  Droplet,
  Briefcase,
  Building2,
  Factory,
  Handshake,
  Tv,
} from "lucide-react"
import { cn } from "@/lib/utils"

const areas = [
  {
    id: "salud",
    title: "Salud",
    icon: Heart,
    description:
      "Consultoría especializada para el sector de la salud, abarcando desde emergencias hasta tecnología médica avanzada.",
    subareas: [
      { name: "Emergencias", icon: Stethoscope },
      { name: "Laboratorio", icon: TestTube },
      { name: "Prótesis", icon: Bone },
      { name: "Droguerías", icon: Pill },
      { name: "Telemedicina", icon: Video },
      { name: "Hematología", icon: Droplet },
    ],
  },
  {
    id: "services-in-company",
    title: "Servicios in Company",
    icon: Briefcase,
    description:
      "Servicios integrales dentro de la empresa, con operación, cobertura y gestión alineadas a cada organización.",
    subareas: [
      { name: "Servicios corporativos", icon: Briefcase },
      { name: "Operación in situ", icon: Building2 },
      { name: "Cobertura en planta", icon: Factory }
    ],
  },
  {
    id: "medios",
    title: "Medios y Comunicación",
    icon: Radio,
    description:
      "Conexión con audiencias y visibilidad de marca. Estrategias de comunicación que generan impacto real.",
    subareas: [
      { name: "Medios tradicionales", icon: Tv },
      { name: "Medios digitales", icon: Radio },
      { name: "Relaciones públicas", icon: Handshake },
      { name: "Gestión de crisis", icon: Shield },
    ],
  },
]

export function Areas() {
  const [activeArea, setActiveArea] = useState(areas[0])

  return (
    <section id="areas" className="w-full overflow-hidden bg-navy-card/40 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-gold-brand sm:text-sm">
            Áreas en Desarrollo
          </span>
          <h2 className="mt-4 text-balance font-serif text-2xl font-semibold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
            Verticales de{" "}
            <span className="text-gold-brand">especialización</span>
          </h2>
          <p className="mt-5 font-sans text-sm tracking-wide text-muted-foreground sm:mt-6 sm:text-lg sm:tracking-wider">
            Nos enfocamos en industrias donde nuestra experiencia genera el mayor
            impacto.
          </p>
        </div>

        <div className="mb-8 flex w-full flex-wrap justify-center gap-2 sm:mb-12 sm:gap-4">
          {areas.map((area) => (
            <button
              key={area.id}
              onClick={() => setActiveArea(area)}
              className={cn(
                "flex min-w-0 items-center justify-center gap-1.5 rounded-full px-3 py-2 font-sans text-xs font-medium uppercase tracking-wide transition-all duration-300 sm:gap-2 sm:px-6 sm:py-3 sm:text-sm sm:tracking-wider",
                activeArea.id === area.id
                  ? "bg-gold-brand text-navy-dark"
                  : "border border-yellow-600/20 bg-navy-card text-white hover:border-gold-brand/50"
              )}
            >
              <area.icon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
              <span className="truncate">{area.title}</span>
            </button>
          ))}
        </div>

        <div className="w-full overflow-hidden rounded-2xl border border-yellow-600/20 bg-navy-card p-5 sm:p-8 md:p-12">
          <div className="grid w-full grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-8">
            <div className="min-w-0">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-brand sm:mb-6 sm:h-16 sm:w-16">
                <activeArea.icon className="h-7 w-7 text-navy-dark sm:h-8 sm:w-8" />
              </div>
              <h3 className="mb-3 font-serif text-xl font-semibold uppercase tracking-wide text-white sm:mb-4 sm:text-2xl">
                {activeArea.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed tracking-wide text-muted-foreground sm:text-lg sm:tracking-wider">
                {activeArea.description}
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {activeArea.subareas.map((subarea, index) => (
                <div
                  key={index}
                  className="flex min-w-0 items-center gap-2.5 rounded-xl border border-yellow-600/20 bg-navy-dark/50 p-3 transition-colors hover:border-gold-brand/50 sm:gap-3 sm:p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-yellow-600/20 bg-navy-card sm:h-10 sm:w-10">
                    <subarea.icon className="h-4 w-4 text-gold-brand sm:h-5 sm:w-5" />
                  </div>
                  <span className="min-w-0 break-words font-sans text-xs font-medium tracking-wide text-white sm:text-sm sm:tracking-wider">
                    {subarea.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
