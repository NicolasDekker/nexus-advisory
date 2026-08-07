import { MessageCircle } from "lucide-react"
import { WHATSAPP_CTA_URL } from "@/lib/whatsapp"

export function WhatsAppWidget() {
  return (
    <a
      href={WHATSAPP_CTA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir WhatsApp de Nexus Advisory Group"
      className="fixed bottom-4 right-4 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold-brand text-navy-dark shadow-xl transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-brand focus-visible:ring-offset-2 focus-visible:ring-offset-navy-dark sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}
