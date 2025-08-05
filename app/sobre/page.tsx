import type { Metadata } from 'next';
import Image from 'next/image';
import { Camera, Award, Users, Heart, MapPin, Calendar, Star, Sparkles, Trophy } from 'lucide-react';
import { getAboutPage, getStrapiMedia } from '@/lib/strapi';
import { ScrollAnimation } from '@/components/scroll-animation';

export const metadata: Metadata = {
  title: 'Sobre | Ana Silva Fotografia',
  description:
    'Conheça Ana Silva, fotógrafa profissional com mais de 8 anos de experiência capturando momentos únicos.',
};

export default async function SobrePage() {
  let aboutData;

  try {
    aboutData = await getAboutPage();
  } catch (error) {
    console.error('Error fetching about page:', error);
    return <div>Erro ao carregar página</div>;
  }

  if (!aboutData) {
    return <div>Página não encontrada</div>;
  }

  const { attributes } = aboutData;
  const profileImageUrl = getStrapiMedia(attributes.profileImage) || attributes.profileImage.data.attributes.url;

  const achievements = [
    {
      icon: Camera,
      title: 'Especialização',
      description: 'Formação em Fotografia Digital e Edição Profissional',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Award,
      title: 'Reconhecimento',
      description: 'Prêmio Melhor Fotógrafa de Casamentos 2023',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      icon: Star,
      title: 'Avaliação',
      description: '5 estrelas no Google com mais de 200 avaliações',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
  ];

  const services = [
    {
      title: 'Casamentos',
      description: 'Cobertura completa do seu dia especial',
      image:
        'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      title: 'Ensaios',
      description: 'Sessões personalizadas para todos os momentos',
      image:
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      title: 'Eventos',
      description: 'Formaturas, aniversários e celebrações',
      image:
        'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-200/20 to-amber-200/20 rounded-full -translate-x-48 -translate-y-48" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-tl from-amber-200/15 to-yellow-200/15 rounded-full translate-x-36 translate-y-36" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <div>
              <ScrollAnimation animation="fade-in-up">
                <div className="inline-flex items-center px-4 py-2 bg-orange-100 rounded-full mb-6">
                  <Heart className="w-4 h-4 mr-2 text-orange-600" />
                  <span className="text-sm font-semibold text-orange-600">Conheça Minha História</span>
                </div>
              </ScrollAnimation>

              <ScrollAnimation animation="fade-in-up" delay={200}>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                    {attributes.title}
                  </span>
                </h1>
              </ScrollAnimation>

              <ScrollAnimation animation="fade-in-up" delay={400}>
                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">{attributes.subtitle}</p>
              </ScrollAnimation>

              <ScrollAnimation animation="fade-in-up" delay={600}>
                <div className="flex items-center space-x-6 mb-8">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-2 text-orange-500" />
                    <span>São Paulo, SP</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-5 h-5 mr-2 text-orange-500" />
                    <span>Desde 2016</span>
                  </div>
                </div>
              </ScrollAnimation>

              <ScrollAnimation animation="fade-in-up" delay={800}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl shadow-soft border border-orange-200/30">
                    <div className="text-3xl font-bold text-orange-600 mb-1">{attributes.yearsExperience}+</div>
                    <p className="text-gray-600 text-sm font-medium">Anos de Experiência</p>
                  </div>
                  <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl shadow-soft border border-amber-200/30">
                    <div className="text-3xl font-bold text-amber-600 mb-1">{attributes.clientsCount}+</div>
                    <p className="text-gray-600 text-sm font-medium">Clientes Satisfeitos</p>
                  </div>
                </div>
              </ScrollAnimation>
            </div>

            {/* Profile Image */}
            <ScrollAnimation animation="fade-in-right" delay={400}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-amber-400/20 rounded-3xl transform rotate-6"></div>
                <div className="relative bg-white p-4 rounded-3xl shadow-large">
                  <Image
                    src={profileImageUrl || '/placeholder.svg'}
                    alt={attributes.profileImage.data?.attributes?.alternativeText || attributes.title}
                    width={500}
                    height={600}
                    className="rounded-2xl w-full object-cover"
                  />
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <ScrollAnimation animation="fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                  Minha Jornada
                </span>
              </h2>
            </ScrollAnimation>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollAnimation animation="fade-in-left">
                <div className="prose prose-lg max-w-none">
                  {attributes.biography.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-gray-700 leading-relaxed mb-6 text-lg">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </ScrollAnimation>

              <ScrollAnimation animation="fade-in-right" delay={300}>
                <div className="space-y-6">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-4 p-6 bg-gradient-to-r from-white to-gray-50 rounded-2xl shadow-soft border border-gray-100 hover:shadow-large transition-all duration-300 hover-lift"
                    >
                      <div className={`p-3 ${achievement.bgColor} rounded-xl`}>
                        <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">{achievement.title}</h3>
                        <p className="text-gray-600">{achievement.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Touch Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollAnimation animation="fade-in-up" delay={200}>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                  Mais que Fotografias,
                </span>
                <br />
                <span className="text-gray-800">Memórias para a Vida</span>
              </h2>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in-up" delay={400}>
              <p className="text-xl text-gray-700 leading-relaxed mb-12">
                Acredito que cada momento tem sua própria história para contar. Meu trabalho vai além de simplesmente
                capturar imagens - é sobre preservar emoções, criar conexões e transformar instantes em memórias que
                durarão para sempre. Cada clique é feito com amor, dedicação e o compromisso de entregar não apenas
                fotos, mas verdadeiras obras de arte que tocam o coração.
              </p>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in-up" delay={600}>
              <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-soft border border-orange-200/30">
                <blockquote className="text-2xl font-medium text-gray-800 italic mb-4">
                  "A fotografia é a arte de capturar não apenas o que vemos, mas o que sentimos."
                </blockquote>
                <cite className="text-orange-600 font-semibold">- Ana Silva</cite>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollAnimation animation="fade-in-up">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                  Minha Especialidade
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Cada tipo de fotografia tem sua própria magia. Descubra como posso capturar seus momentos especiais
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <ScrollAnimation key={index} animation="fade-in-up" delay={index * 200}>
                <div className="group relative overflow-hidden rounded-3xl shadow-soft hover:shadow-large transition-all duration-500 hover-lift bg-white">
                  <div className="aspect-[4/3] overflow-hidden">
                    <Image
                      src={service.image || '/placeholder.svg'}
                      alt={service.title}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
 
                  <div className="p-6 h-[14vh]">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
