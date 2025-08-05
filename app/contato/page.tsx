import type { Metadata } from "next"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"

export const metadata: Metadata = {
  title: "Contato | Ana Silva Fotografia",
  description: "Entre em contato para agendar sua sessão de fotos ou tirar dúvidas sobre nossos serviços.",
}

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Espaçamento para compensar a navegação fixa */}
      <div className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Contato
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Vamos conversar sobre seu projeto? Entre em contato e vamos criar algo incrível juntos!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
