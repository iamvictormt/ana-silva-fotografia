'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Camera, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getSiteSettings, getStrapiMedia } from '@/lib/strapi';
import type { SiteSettings } from '@/types/strapi';
import { LoadingSpinner } from './loading-spinner';

export function Hero() {
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSettings() {
      try {
        const settings = await getSiteSettings();
        setSiteSettings(settings);
      } catch (error) {
        console.error('Error fetching site settings:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchSettings();
  }, []);

  if (loading || !siteSettings) {
    return (
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="absolute inset-0 bg-gradient-primary opacity-20" />
        <div className="relative z-10 text-center space-y-6">
          <div className="w-16 h-16 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center animate-pulse">
            <Camera className="w-8 h-8 text-orange-500" />
          </div>
          <div className="space-y-4">
            <div className="h-16 bg-gray-300 rounded-lg w-96 mx-auto animate-pulse" />
            <div className="h-8 bg-gray-300 rounded w-64 mx-auto animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  const { attributes } = siteSettings;
  const heroImageUrl = getStrapiMedia(attributes.heroImage) || attributes.heroImage.data.attributes.url;

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src={heroImageUrl || '/placeholder.svg'}
          alt="Hero Banner"
          fill
          className="object-cover animate-scale-in"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-orange-900/20 to-transparent" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-orange-400 rounded-full animate-bounce-gentle opacity-60" />
      <div
        className="absolute top-40 right-20 w-3 h-3 bg-amber-400 rounded-full animate-bounce-gentle opacity-40"
        style={{ animationDelay: '1s' }}
      />
      <div
        className="absolute bottom-32 left-20 w-1 h-1 bg-yellow-400 rounded-full animate-bounce-gentle opacity-80"
        style={{ animationDelay: '2s' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-4 animate-fade-in-up">
        <div className="mb-6">
          <div className="inline-flex items-center px-4 py-2 bg-orange-50 rounded-full mb-6">
            <Camera className="w-4 h-4 mr-2 text-orange-600" />
            <span className="text-sm font-semibold text-orange-600">Fotografia Profissional</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          <span className="inline-block animate-fade-in-left bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent text-shadow-lg">
            {attributes.tagline.split(' ').slice(0, 1).join(' ')}
          </span>
          <br />
          <span
            className="inline-block animate-fade-in-right text-white/90 text-shadow-lg"
            style={{ animationDelay: '0.3s' }}
          >
            {attributes.tagline.split(' ').slice(1).join(' ')}
          </span>
        </h1>

        <p
          className="text-xl md:text-2xl lg:text-3xl mb-12 text-white/80 max-w-3xl mx-auto leading-relaxed animate-fade-in"
          style={{ animationDelay: '0.6s' }}
        >
          {attributes.description}
        </p>

        <div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up"
          style={{ animationDelay: '0.9s' }}
        >
          <Button
            asChild
            size="lg"
            className="w-60 text-center bg-gradient-warm hover:shadow-warm text-white border-0 px-8 py-4 text-lg font-semibold hover-lift transition-all duration-300 group"
          >
            <Link href="/portfolio" className="flex justify-center items-center">
              Ver Portfólio
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-60 text-center border-2 border-white/30 text-white hover:bg-white hover:text-white-900 glass-effect px-8 py-4 text-lg font-semibold hover-lift transition-all duration-300 bg-transparent"
          >
            <Link href="/contato" className="flex justify-center items-center">
              Entre em Contato
            </Link>
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center animate-bounce-gentle">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse-soft" />
          </div>
        </div>
      </div>
    </section>
  );
}
