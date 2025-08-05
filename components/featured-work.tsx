'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { getFeaturedPortfolioItems, getStrapiMedia } from '@/lib/strapi';
import type { PortfolioItem } from '@/types/strapi';
import { ScrollAnimation } from './scroll-animation';
import { LoadingSpinner } from './loading-spinner';
import { Eye, Star } from 'lucide-react';

export function FeaturedWork() {
  const [featuredItems, setFeaturedItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeaturedItems() {
      try {
        const items = await getFeaturedPortfolioItems();
        setFeaturedItems(items.slice(0, 3));
      } catch (error) {
        console.error('Error fetching featured items:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchFeaturedItems();
  }, []);

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-orange-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-orange-100 rounded-full -translate-x-36 -translate-y-36 opacity-30" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-100 rounded-full translate-x-48 translate-y-48 opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollAnimation animation="fade-in-up" className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-orange-50 rounded-full mb-6">
            <Star className="w-4 h-4 mr-2 text-orange-600" />
            <span className="text-sm font-semibold text-orange-600">Trabalhos Especiais</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
            Trabalhos em Destaque
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Uma seleção cuidadosa dos meus trabalhos mais marcantes e emocionantes
          </p>
        </ScrollAnimation>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <ScrollAnimation key={index} delay={index * 200} animation="scale-in">
                  <div className="group relative">
                    <div className="aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl skeleton" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <LoadingSpinner size="lg" color="primary" />
                    </div>
                  </div>
                </ScrollAnimation>
              ))
            : featuredItems.map((item, index) => {
                const imageUrl = getStrapiMedia(item.attributes.image) || item.attributes.image.data.attributes.url;
                return (
                  <ScrollAnimation key={item.id} delay={index * 200} animation="scale-in">
                    <div className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-large transition-all duration-500 hover-lift bg-white">
                      <div className="aspect-[4/3] overflow-hidden">
                        <Image
                          src={imageUrl || '/placeholder.svg'}
                          alt={item.attributes.image.data?.attributes?.alternativeText || item.attributes.title}
                          width={600}
                          height={400}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <div className="flex items-center mb-3">
                            <span className="px-3 py-1 bg-orange-500 rounded-full text-xs font-semibold">
                              {item.attributes.category.data.attributes.name}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold mb-2">{item.attributes.title}</h3>
                          {item.attributes.description && (
                            <p className="text-sm text-white/80 line-clamp-2">{item.attributes.description}</p>
                          )}
                          <div className="flex items-center mt-4 space-x-4">
                            <div className="flex items-center text-white/70">
                              <Eye className="w-4 h-4 mr-1" />
                              <span className="text-xs">Ver detalhes</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                        <span className="text-xs font-semibold text-gray-700">
                          {item.attributes.category.data.attributes.name}
                        </span>
                      </div>

                      {/* Featured Star */}
                      <div className="absolute top-4 right-4 p-2 bg-orange-500 rounded-full">
                        <Star className="w-3 h-3 text-white fill-current" />
                      </div>
                    </div>
                  </ScrollAnimation>
                );
              })}
        </div>

        <ScrollAnimation animation="fade-in-up" className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-warm hover:shadow-warm text-white px-8 py-4 text-lg font-semibold hover-lift group"
          >
            <Link href="/portfolio">Ver Portfólio Completo</Link>
          </Button>
        </ScrollAnimation>
      </div>
    </section>
  );
}
