import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Camera, Sparkles, Heart } from 'lucide-react';

export function CallToAction() {
  return (
    <section className="py-24 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-200/30 to-amber-200/30 rounded-full -translate-x-48 -translate-y-48 animate-pulse-soft" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-tl from-amber-200/20 to-yellow-200/20 rounded-full translate-x-36 translate-y-36 animate-bounce-gentle" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-orange-100/40 to-amber-100/40 rounded-full animate-pulse-soft" />

      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-3 h-3 bg-orange-400 rounded-full animate-bounce-gentle opacity-60" />
      <div
        className="absolute top-32 right-32 w-2 h-2 bg-amber-400 rounded-full animate-bounce-gentle opacity-80"
        style={{ animationDelay: '1s' }}
      />
      <div
        className="absolute bottom-24 left-32 w-4 h-4 bg-yellow-400 rounded-full animate-bounce-gentle opacity-50"
        style={{ animationDelay: '2s' }}
      />

      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Icon Badge */}
        <div className="inline-flex items-center px-4 py-2 bg-white/80 rounded-full mb-6">
          <Sparkles className="w-4 h-4 mr-2 text-orange-600" />
          <span className="text-sm font-semibold text-orange-600">Vamos Criar Algo Incrível Juntos</span>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
              Pronto para Capturar
            </span>
            <br />
            <span className="text-gray-800">Seus Momentos?</span>
          </h2>

          <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto">
            Transforme seus momentos especiais em memórias eternas.
            <span className="text-orange-600 font-semibold"> Entre em contato hoje mesmo</span> e vamos planejar juntos
            a sessão de fotos perfeita para você.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Button
            asChild
            size="lg"
            className="bg-gradient-warm hover:shadow-warm text-white border-0 px-10 py-6 text-xl font-bold rounded-2xl hover-lift transition-all duration-300 group shadow-large"
          >
            <Link href="/contato">Agendar Minha Sessão Agora</Link>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft border border-orange-200/30 hover:shadow-large transition-all duration-300 hover-lift">
            <div className="text-3xl font-bold text-orange-600 mb-2">500+</div>
            <p className="text-gray-700 font-medium">Clientes Satisfeitos</p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft border border-amber-200/30 hover:shadow-large transition-all duration-300 hover-lift">
            <div className="text-3xl font-bold text-amber-600 mb-2">8+</div>
            <p className="text-gray-700 font-medium">Anos de Experiência</p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft border border-yellow-200/30 hover:shadow-large transition-all duration-300 hover-lift">
            <div className="text-3xl font-bold text-yellow-600 mb-2">98%</div>
            <p className="text-gray-700 font-medium">Taxa de Satisfação</p>
          </div>
        </div>
      </div>
    </section>
  );
}
