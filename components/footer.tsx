"use client"

import Link from "next/link"
import { Camera, Instagram, Facebook, Mail, Phone, MapPin, Heart } from "lucide-react"
import { useEffect, useState } from "react"
import { getSiteSettings } from "@/lib/strapi"
import type { SiteSettings } from "@/types/strapi"
import Image from "next/image"

export function Footer() {
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null)

  useEffect(() => {
    async function fetchSettings() {
      try {
        const settings = await getSiteSettings()
        setSiteSettings(settings)
      } catch (error) {
        console.error("Error fetching site settings:", error)
      }
    }

    fetchSettings()
  }, [])

  const currentYear = new Date().getFullYear()

  // Função para scroll suave ao clicar em links internos
  const handleLinkClick = () => {
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }, 100)
  }

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-full -translate-x-48 -translate-y-48" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-tl from-orange-400/5 to-yellow-400/5 rounded-full translate-x-36 translate-y-36" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <Link href="/" onClick={handleLinkClick} className="flex items-center space-x-3 mb-6 group">
            <div
              className={`p-2 rounded-xl transition-all duration-300 text-white group-hover:scale-110`}
            >
              <Image src={'/logo.png'} alt={'Logo Ana Silva Fotografia'} width={400} height={500} className="rounded-lg shadow-lg w-10" />
            </div>
              <div>
                <span className="font-bold text-2xl">Ana Silva</span>
                <div className="text-orange-400 text-sm font-medium">Fotografia</div>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Fotógrafa profissional especializada em capturar momentos únicos com qualidade e sensibilidade artística.
              Transformando suas memórias em arte.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-xl text-gray-400 hover:text-white hover:bg-gradient-warm transition-all duration-300 hover:scale-110"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-xl text-gray-400 hover:text-white hover:bg-gradient-warm transition-all duration-300 hover:scale-110"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${siteSettings?.attributes.email || "contato@anasilva.com.br"}`}
                className="p-3 bg-gray-800 rounded-xl text-gray-400 hover:text-white hover:bg-gradient-warm transition-all duration-300 hover:scale-110"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-white">Navegação</h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/"
                  onClick={handleLinkClick}
                  className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  onClick={handleLinkClick}
                  className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Portfólio
                </Link>
              </li>
              <li>
                <Link
                  href="/sobre"
                  onClick={handleLinkClick}
                  className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Sobre
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  onClick={handleLinkClick}
                  className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-white">Contato</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">{siteSettings?.attributes.address || "São Paulo, SP - Brasil"}</p>
                  <p className="text-gray-500 text-sm">Atendimento em toda região metropolitana</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <a
                  href={`tel:${siteSettings?.attributes.phone || "(11) 99999-9999"}`}
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  {siteSettings?.attributes.phone || "(11) 99999-9999"}
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <a
                  href={`mailto:${siteSettings?.attributes.email || "contato@anasilva.com.br"}`}
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  {siteSettings?.attributes.email || "contato@anasilva.com.br"}
                </a>
              </div>

              {siteSettings?.attributes.workingHours && (
                <div className="mt-6 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                  <h4 className="text-white font-medium mb-2">Horário de Atendimento</h4>
                  <p className="text-gray-400 text-sm">{siteSettings.attributes.workingHours}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-400">
              <span>&copy; {currentYear} Ana Silva Fotografia.</span>
              <span>Todos os direitos reservados.</span>
            </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
            <Link
              href="/contato"
              onClick={handleLinkClick}
              className="text-gray-500 hover:text-gray-300 transition-colors duration-300"
            >
              Política de Privacidade
            </Link>
            <Link
              href="/contato"
              onClick={handleLinkClick}
              className="text-gray-500 hover:text-gray-300 transition-colors duration-300"
            >
              Termos de Uso
            </Link>
            <Link
              href="/contato"
              onClick={handleLinkClick}
              className="text-gray-500 hover:text-gray-300 transition-colors duration-300"
            >
              FAQ
            </Link>
          </div>
          </div>


        </div>
      </div>
    </footer>
  )
}
