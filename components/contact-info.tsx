"use client"
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { getSiteSettings } from "@/lib/strapi"
import type { SiteSettings } from "@/types/strapi"

export function ContactInfo() {
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchSettings() {
      try {
        const settings = await getSiteSettings()
        setSiteSettings(settings)
      } catch (error) {
        console.error("Error fetching site settings:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchSettings()
  }, [])

  if (loading || !siteSettings) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-lg animate-pulse">
        <div className="h-8 bg-gray-200 rounded mb-6 w-48"></div>
        <div className="space-y-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex space-x-4">
              <div className="w-6 h-6 bg-gray-200 rounded"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded mb-2 w-24"></div>
                <div className="h-4 bg-gray-200 rounded w-32"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const { attributes } = siteSettings

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Informações de Contato</h2>

      <div className="space-y-6">
        <div className="flex items-start space-x-4">
          <MapPin className="w-6 h-6 text-gray-600 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900">Localização</h3>
            <p className="text-gray-600">{attributes.address}</p>
            <p className="text-gray-600">Atendimento em toda a região metropolitana</p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <Phone className="w-6 h-6 text-gray-600 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900">Telefone</h3>
            <p className="text-gray-600">{attributes.phone}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <Mail className="w-6 h-6 text-gray-600 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900">E-mail</h3>
            <p className="text-gray-600">{attributes.email}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <Clock className="w-6 h-6 text-gray-600 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900">Horário de Atendimento</h3>
            <p className="text-gray-600">{attributes.workingHours}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
