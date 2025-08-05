import { Camera, Users, Flower, Mountain, Sparkles, Ticket } from 'lucide-react';
import { ScrollAnimation } from './scroll-animation';

export function Services() {
  const services = [
    {
      icon: Ticket,
      title: 'Eventos',
      description: 'Casamentos, formaturas, aniversários e eventos corporativos com cobertura completa.',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      hoverColor: 'group-hover:text-orange-600',
    },
    {
      icon: Camera,
      title: 'Ensaios',
      description: 'Ensaios individuais, casal, família e gestante em locações especiais ou estúdio.',
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
      hoverColor: 'group-hover:text-amber-600',
    },
    {
      icon: Flower,
      title: 'Retratos',
      description: 'Retratos artísticos e corporativos que capturam a essência e personalidade única de cada pessoa.',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      hoverColor: 'group-hover:text-yellow-600',
    },
    {
      icon: Mountain,
      title: 'Natureza',
      description: 'Paisagens, vida selvagem e fotografia de natureza para projetos artísticos e comerciais.',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      hoverColor: 'group-hover:text-green-600',
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full translate-x-48 -translate-y-48 opacity-30" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-yellow-100 to-green-100 rounded-full -translate-x-36 translate-y-36 opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollAnimation animation="fade-in-up" className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-orange-50 rounded-full mb-6">
            <Sparkles className="w-4 h-4 mr-2 text-orange-600" />
            <span className="text-sm font-semibold text-orange-600">Nossos Serviços</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
            Serviços Especializados
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Oferecemos uma ampla gama de serviços fotográficos para atender todas as suas necessidades com excelência
          </p>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ScrollAnimation key={index} delay={index * 150} animation="fade-in-up" className="group">
              <div className="relative p-8 rounded-2xl bg-white shadow-soft hover:shadow-large transition-all duration-500 hover-lift border border-gray-100 overflow-hidden">
                {/* Icon Container */}
                <div
                  className={`relative w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className={`w-8 h-8 ${service.iconColor}`} />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3
                    className={`text-xl font-bold text-gray-900 mb-4 ${service.hoverColor} transition-colors duration-300`}
                  >
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 to-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Call to Action */}
        <ScrollAnimation animation="fade-in-up" delay={600} className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-full border border-orange-200">
            <span className="text-orange-700 font-medium">Interessado em algum serviço?</span>
            <span className="ml-2 text-orange-600 font-semibold cursor-pointer hover:text-orange-700 transition-colors">
              Entre em contato →
            </span>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
