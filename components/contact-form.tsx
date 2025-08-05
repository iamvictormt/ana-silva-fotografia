"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send } from "lucide-react"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    alert("Mensagem enviada com sucesso! Retornaremos em breve.")
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Envie uma Mensagem</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="nome">Nome *</Label>
            <Input id="nome" name="nome" required placeholder="Seu nome completo" />
          </div>
          <div>
            <Label htmlFor="telefone">Telefone *</Label>
            <Input id="telefone" name="telefone" type="tel" required placeholder="(11) 99999-9999" />
          </div>
        </div>

        <div>
          <Label htmlFor="email">E-mail *</Label>
          <Input id="email" name="email" type="email" required placeholder="seu@email.com" />
        </div>

        <div>
          <Label htmlFor="servico">Tipo de Serviço</Label>
          <Select name="servico">
            <SelectTrigger>
              <SelectValue placeholder="Selecione o tipo de serviço" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="casamento">Casamento</SelectItem>
              <SelectItem value="ensaio">Ensaio</SelectItem>
              <SelectItem value="evento">Evento</SelectItem>
              <SelectItem value="retrato">Retrato</SelectItem>
              <SelectItem value="corporativo">Corporativo</SelectItem>
              <SelectItem value="outro">Outro</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="data">Data do Evento (se aplicável)</Label>
          <Input id="data" name="data" type="date" />
        </div>

        <div>
          <Label htmlFor="mensagem">Mensagem *</Label>
          <Textarea id="mensagem" name="mensagem" required placeholder="Conte-me mais sobre seu projeto..." rows={5} />
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            "Enviando..."
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Enviar Mensagem
            </>
          )}
        </Button>
      </form>
    </div>
  )
}
