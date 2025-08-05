'use client';

import Image from 'next/image';
import { Star, Quote } from 'lucide-react';
import { ScrollAnimation } from './scroll-animation';

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Maria Santos',
      role: 'Noiva',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'Ana capturou cada momento do nosso casamento de forma mágica. As fotos ficaram simplesmente perfeitas. Recomendo de olhos fechados!',
      event: 'Casamento - Dezembro 2023',
    },
    {
      id: 2,
      name: 'Carlos Oliveira',
      role: 'Empresário',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'Profissionalismo excepcional! Ana fez meu ensaio corporativo e o resultado superou todas as expectativas. Fotos de alta qualidade.',
      event: 'Ensaio Corporativo - Janeiro 2024',
    },
    {
      id: 3,
      name: 'Juliana Costa',
      role: 'Mãe',
      image:
        'https://images.unsplash.com/photo-1514626585111-9aa86183ac98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'O ensaio gestante foi uma experiência incrível. Ana tem um olhar sensível e conseguiu capturar toda a emoção desse momento especial da minha vida.',
      event: 'Ensaio Gestante - Novembro 2023',
    },
    {
      id: 4,
      name: 'Roberto Silva',
      role: 'Pai de Família',
      image:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'Fizemos um ensaio em família e foi maravilhoso! Ana tem uma paciência incrível com as crianças e conseguiu fotos naturais e espontâneas.',
      event: 'Ensaio Família - Outubro 2023',
    },
    {
      id: 5,
      name: 'Amanda Ferreira',
      role: 'Formanda',
      image:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'Minha formatura ficou eternizada de forma linda! Ana é muito criativa e profissional. As fotos ficaram perfeitas para esse momento tão importante.',
      event: 'Formatura - Dezembro 2023',
    },
    {
      id: 6,
      name: 'Lucas Mendes',
      role: 'Noivo',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'O pré-wedding foi incrível! Ana nos deixou super à vontade e as fotos ficaram naturais e românticas. Mal podemos esperar pelo casamento!',
      event: 'Pré-Wedding - Setembro 2023',
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-orange-50 to-amber-50 rounded-full translate-x-48 -translate-y-48 opacity-60" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-yellow-50 to-orange-50 rounded-full -translate-x-36 translate-y-36 opacity-40" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollAnimation animation="fade-in-up" className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-orange-50 rounded-full mb-6">
            <Quote className="w-4 h-4 mr-2 text-orange-600" />
            <span className="text-sm font-semibold text-orange-600">Depoimentos</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
            O Que Dizem Nossos Clientes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A satisfação dos nossos clientes é nossa maior recompensa. Veja o que eles têm a dizer sobre nosso trabalho
          </p>
        </ScrollAnimation>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <ScrollAnimation key={testimonial.id} delay={index * 150} animation="fade-in-up">
              <div className="group relative bg-white p-8 rounded-2xl shadow-soft hover:shadow-large transition-all duration-500 hover-lift border border-gray-100 overflow-hidden">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                  <Quote className="w-12 h-12 text-orange-500" />
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-700 leading-relaxed mb-6 relative z-10 h-[10vh]">
                  "{testimonial.text}"
                </blockquote>

                {/* Client Info */}
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Image
                      src={testimonial.image || '/placeholder.svg'}
                      alt={testimonial.name}
                      width={60}
                      height={60}
                      className="rounded-full object-cover ring-2 ring-orange-100 group-hover:ring-orange-200 transition-all duration-300 w-20 h-20"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500 mb-1">{testimonial.role}</p>
                    <p className="text-xs text-orange-600 font-medium">{testimonial.event}</p>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 to-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Call to Action */}
        <ScrollAnimation animation="fade-in-up" delay={800} className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-100 to-amber-100 rounded-full border border-orange-200">
            <span className="text-orange-700 font-medium">Quer fazer parte dessa história?</span>
            <span className="ml-2 text-orange-600 font-semibold cursor-pointer hover:text-orange-700 transition-colors">
              Entre em contato →
            </span>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
