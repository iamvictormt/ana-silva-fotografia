'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { name: 'Início', href: '/' },
    { name: 'Portfólio', href: '/portfolio' },
    { name: 'Sobre', href: '/sobre' },
    { name: 'Contato', href: '/contato' },
  ];

  // Verifica se está na página inicial
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Define se deve usar o estilo transparente (apenas na home page e sem scroll)
  const isTransparent = isHomePage && !scrolled;

  // Função para fechar o menu mobile e fazer scroll suave
  const handleLinkClick = () => {
    setIsOpen(false);
    // Pequeno delay para permitir que a navegação aconteça antes do scroll
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }, 100);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isTransparent ? 'bg-transparent' : 'bg-white/95 backdrop-blur-md shadow-soft'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3 group" onClick={handleLinkClick}>
            <div
              className={`p-2 rounded-xl transition-all duration-300 text-white group-hover:scale-110`}
            >
              <Image
                src={'/logo.png'}
                alt={'Logo Ana Silva Fotografia'}
                width={400}
                height={500}
                className="w-10"
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-bold text-2xl transition-colors duration-300 ${
                  isTransparent ? 'text-white' : 'text-orange-500'
                }`}
              >
                Ana Silva
              </span>
              <span
                className={`text-xs font-medium transition-colors duration-300 ${
                  isTransparent ? 'text-white/70' : 'text-orange-600'
                }`}
              >
                Fotografia
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={handleLinkClick}
                className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 ${
                  pathname === item.href
                    ? isTransparent
                      ? 'text-white glass-effect'
                      : 'text-orange-600 bg-orange-50'
                    : isTransparent
                    ? 'text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-md'
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
                style={{ animationDelay: `${index * 0.1}s`, border: `${isTransparent ? 0 : ''}` }}
              >
                {item.name}
                {pathname === item.href && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full animate-pulse-soft" />
                )}
              </Link>
            ))}

            <Button
              asChild
              size="sm"
              className={`ml-4 px-6 py-5 font-semibold transition-all duration-300 hover:scale-105 ${
                isTransparent
                  ? 'bg-white text-gray-900 hover:bg-white/90'
                  : 'bg-gradient-warm text-white hover:shadow-warm'
              }`}
            >
              <Link href="/contato" onClick={handleLinkClick}>
                Contato
              </Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className={`md:hidden p-2 rounded-xl transition-all duration-300 flex items-center justify-center hover:scale-110 ${
              isTransparent ? 'text-white hover:bg-white/10 backdrop-blur-md' : 'text-gray-900 hover:bg-orange-50'
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="relative w-6 h-6 flex items-center justify-center">
              <Menu
                className={`absolute transition-all duration-300 ${
                  isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'
                }`}
              />
              <X
                className={`absolute transition-all duration-300 ${
                  isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'
                }`}
              />
            </span>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className={`py-6 space-y-2 rounded-2xl mx-4 mb-4 ${isTransparent ? 'bg-white/95 backdrop-blur-md shadow-soft border border-gray-200/50' : ''}`}>
            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={`block px-6 py-3 mx-2 rounded-xl font-medium transition-all duration-300 transform ${
                  pathname === item.href
                    ? 'text-orange-600 bg-orange-50 scale-105'
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50 hover:scale-105'
                }`}
                onClick={handleLinkClick}
                style={{
                  animationDelay: `${index * 0.1}s`,
                  transform: isOpen ? 'translateX(0)' : 'translateX(-20px)',
                  transition: `all 0.3s ease-out ${index * 0.1}s`,
                }}
              >
                {item.name}
              </Link>
            ))}
            <div className="px-2 pt-4">
              <Button asChild className="w-full bg-gradient-warm text-white hover:shadow-warm font-semibold">
                <Link href="/contato" onClick={handleLinkClick}>
                  Entre em Contato
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
