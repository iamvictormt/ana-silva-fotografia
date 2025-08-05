'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { getPortfolioItems, getCategories, getStrapiMedia } from '@/lib/strapi';
import type { PortfolioItem, Category } from '@/types/strapi';
import { ScrollAnimation } from './scroll-animation';
import { LoadingSpinner } from './loading-spinner';
import { Filter, Grid, Eye, Heart } from 'lucide-react';

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterLoading, setFilterLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setFilterLoading(true);
        const [itemsData, categoriesData] = await Promise.all([getPortfolioItems(activeCategory), getCategories()]);

        setPortfolioItems(itemsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching portfolio data:', error);
      } finally {
        setLoading(false);
        setFilterLoading(false);
      }
    }

    fetchData();
  }, [activeCategory]);

  const allCategories = [{ id: 0, attributes: { name: 'Todos', slug: 'todos' } }, ...categories];

  const handleCategoryChange = (slug: string) => {
    if (slug !== activeCategory) {
      setFilterLoading(true);
      setActiveCategory(slug);
    }
  };

  return (
    <div className="relative">
      {/* Category Filter */}
      <ScrollAnimation animation="fade-in-up" className="mb-16">
        <div className="flex items-center justify-center mb-8">
          <div className="inline-flex items-center px-4 py-2 bg-orange-50 rounded-full mb-6">
            <Filter className="w-4 h-4 mr-2 text-orange-600" />
            <span className="text-sm font-semibold text-orange-600">Filtrar por Categoria</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {allCategories.map((category, index) => (
            <Button
              key={category.id}
              variant={activeCategory === category.attributes.slug ? 'default' : 'outline'}
              onClick={() => handleCategoryChange(category.attributes.slug)}
              className={`min-w-[120px] px-6 py-3 font-semibold transition-all duration-300 hover:scale-105 ${
                activeCategory === category.attributes.slug
                  ? 'bg-gradient-warm text-white shadow-warm hover:shadow-lg'
                  : 'border-2 border-gray-200 text-gray-700 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50'
              }`}
              disabled={filterLoading}
              style={{ animationDelay: `${index * 0.1}s`, cursor: "pointer" }}
            >
              {filterLoading && activeCategory === category.attributes.slug ? (
                <LoadingSpinner size="sm" color="white" />
              ) : (
                category.attributes.name
              )}
            </Button>
          ))}
        </div>
      </ScrollAnimation>

      {/* Loading State */}
      {loading && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, index) => (
            <ScrollAnimation key={index} delay={index * 100} animation="scale-in">
              <div className="aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl skeleton relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <LoadingSpinner size="lg" color="primary" />
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      )}

      {/* Image Grid */}
      {!loading && (
        <>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center text-gray-600">
              <span className="font-medium">
                {portfolioItems.length} {portfolioItems.length === 1 ? 'imagem' : 'imagens'} encontrada
                {portfolioItems.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          <div
            className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500 ${
              filterLoading ? 'opacity-50' : 'opacity-100'
            }`}
          >
            {portfolioItems.map((item, index) => {
              const imageUrl = getStrapiMedia(item.attributes.image) || item.attributes.image.data.attributes.url;
              return (
                <ScrollAnimation key={`${item.id}-${activeCategory}`} delay={index * 100} animation="scale-in">
                  <div className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-large transition-all duration-500 hover-lift bg-white">
                    <div className="aspect-[4/3] overflow-hidden">
                      <Image
                        src={imageUrl || '/placeholder.svg'}
                        alt={item.attributes.image.data?.attributes?.alternativeText || item.attributes.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="flex items-center justify-between mb-3">
                          <span className="px-3 py-1 bg-orange-500 rounded-full text-xs font-semibold">
                            {item.attributes.category.data.attributes.name}
                          </span>
                          <div className="flex items-center space-x-2">
                            <div className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors cursor-pointer">
                              <Eye className="w-4 h-4" />
                            </div>
                            {item.attributes.featured && (
                              <div className="p-2 bg-orange-500/80 backdrop-blur-sm rounded-full">
                                <Heart className="w-4 h-4 fill-current" />
                              </div>
                            )}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{item.attributes.title}</h3>
                        {item.attributes.description && (
                          <p className="text-sm text-white/80 line-clamp-2">{item.attributes.description}</p>
                        )}
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-xs font-semibold text-gray-700">
                        {item.attributes.category.data.attributes.name}
                      </span>
                    </div>

                    {/* Featured Badge */}
                    {item.attributes.featured && (
                      <div className="absolute top-4 right-4 p-2 bg-orange-500 rounded-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <Heart className="w-3 h-3 text-white fill-current animate-pulse-soft" />
                      </div>
                    )}
                  </div>
                </ScrollAnimation>
              );
            })}
          </div>

          {portfolioItems.length === 0 && !loading && (
            <ScrollAnimation animation="fade-in-up" className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Grid className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Nenhuma imagem encontrada</h3>
                <p className="text-gray-600">Não há imagens disponíveis para a categoria selecionada no momento.</p>
              </div>
            </ScrollAnimation>
          )}
        </>
      )}
    </div>
  );
}
