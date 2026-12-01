import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { CaseStudy } from "@/components/case-study"
import { Areas } from "@/components/areas"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppWidget } from "@/components/whatsapp-widget"

export default function HomePage() {
  return (
    <main className="w-full max-w-full overflow-x-hidden">
      <Header />
      <Hero />
      <About />
      {/* <Services /> */}
      <CaseStudy />
      <Areas />
      <Contact />
      <Footer />
      <WhatsAppWidget />
    </main>
  )
}
