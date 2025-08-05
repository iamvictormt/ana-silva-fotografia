import type { Metadata } from "next"
import { PortfolioGallery } from "@/components/portfolio-gallery"

export const metadata: Metadata = {
  title: "Portfólio | Ana Silva Fotografia",
  description: "Explore meu portfólio de fotografia com trabalhos em eventos, ensaios, natureza e muito mais.",
}

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Espaçamento para compensar a navegação fixa */}
      <div className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Portfólio
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Uma seleção dos meus trabalhos mais marcantes, organizados por categoria
            </p>
          </div>
          <PortfolioGallery />
        </div>
      </div>
    </div>
  )
}
