"use client"

import { useState } from "react"
import { Heart, Shield, Radio, Stethoscope, TestTube, Bone, Pill, Video, Droplet, Building, Handshake, Tv, Eye } from "lucide-react"
import { cn } from "@/lib/utils"

const areas = [
  {
    id: "salud",
    title: "Salud",
    icon: Heart,
    description: "Consultoría especializada para el sector de la salud, abarcando desde emergencias hasta tecnología médica avanzada.",
    subareas: [
      { name: "Emergencias", icon: Stethoscope },
      { name: "Laboratorio", icon: TestTube },
      { name: "Prótesis", icon: Bone },
      { name: "Droguerías", icon: Pill },
      { name: "Telemedicina", icon: Video },
      { name: "Hematología", icon: Droplet }
    ]
  },
  {
    id: "seguros",
    title: "Seguros y ART",
    icon: Shield,
    description: "Gestión integral y protección empresarial. Asesoramiento completo en seguros corporativos y riesgos del trabajo.",
    subareas: [
      { name: "Seguros corporativos", icon: Building },
      { name: "ART", icon: Shield },
      { name: "Gestión de siniestros", icon: Handshake },
      { name: "Análisis de riesgos", icon: Eye }
    ]
  },
  {
    id: "medios",
    title: "Medios y Comunicación",
    icon: Radio,
    description: "Conexión con audiencias y visibilidad de marca. Estrategias de comunicación que generan impacto real.",
    subareas: [
      { name: "Medios tradicionales", icon: Tv },
      { name: "Medios digitales", icon: Radio },
      { name: "Relaciones públicas", icon: Handshake },
      { name: "Gestión de crisis", icon: Shield }
    ]
  }
]

export function Areas() {
  const [activeArea, setActiveArea] = useState(areas[0])

  return (
    <section id="areas" className="py-24 bg-primary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Áreas en Desarrollo
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl text-balance">
            Verticales de{" "}
            <span className="text-accent">especialización</span>
          </h2>
          <p className="mt-6 text-lg text-primary-foreground/70">
            Nos enfocamos en industrias donde nuestra experiencia genera el mayor impacto.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {areas.map((area) => (
            <button
              key={area.id}
              onClick={() => setActiveArea(area)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300",
                activeArea.id === area.id
                  ? "bg-accent text-accent-foreground"
                  : "bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"
              )}
            >
              <area.icon className="w-5 h-5" />
              {area.title}
            </button>
          ))}
        </div>

        {/* Active area content */}
        <div className="bg-primary-foreground/5 rounded-2xl p-8 md:p-12 border border-primary-foreground/10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-6">
                <activeArea.icon className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">
                {activeArea.title}
              </h3>
              <p className="text-primary-foreground/70 text-lg leading-relaxed">
                {activeArea.description}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {activeArea.subareas.map((subarea, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 hover:border-accent/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                    <subarea.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-primary-foreground">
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
