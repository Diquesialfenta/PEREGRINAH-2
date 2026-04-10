import React from 'react';
import {
  Heart,
  Stethoscope,
  Eye,
  Scan,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const services = [
  {
    name: 'Medicina General',
    icon: Stethoscope,
    description: 'Atención médica integral y prevención',
    color: '#3B82F6',
    bgGradient: 'from-blue-50 to-blue-100',
    wspMessage: 'Hola PEREGRINAH, me gustaría información y disponibilidad para una consulta de Medicina General.'
  },
  {
    name: 'Gineco-Obstetricia',
    icon: Heart,
    description: 'Cuidado especializado de la mujer',
    color: '#EC4899',
    bgGradient: 'from-pink-50 to-pink-100',
    wspMessage: 'Hola PEREGRINAH, me gustaría conocer precios y disponibilidad para consulta de Gineco-Obstetricia.'
  },
  {
    name: 'Colposcopia Digital',
    icon: Eye,
    description: 'Diagnóstico de precisión',
    color: '#8B5CF6',
    bgGradient: 'from-purple-50 to-purple-100',
    wspMessage: 'Hola PEREGRINAH, quisiera información sobre precios y disponibilidad de Colposcopia Digital.'
  },
  {
    name: 'Ecografía General y Especializada',
    icon: Scan,
    description: 'Tecnología moderna en diagnóstico',
    color: '#00B5B5',
    bgGradient: 'from-cyan-50 to-cyan-100',
    wspMessage: 'Hola PEREGRINAH, me interesa información sobre precios y disponibilidad de Ecografía General y Especializada.'
  },
];

const ServicesSection: React.FC = () => {
  const revealRef = useReveal();

  return (
    <section ref={revealRef} className="py-32 bg-gradient-to-b from-white via-[#f0fffe] to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#00B5B5]/5 rounded-full blur-3xl -z-0"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#3B82F6]/5 rounded-full blur-3xl -z-0"></div>

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20 reveal">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-[#00B5B5]"></div>
            <h4 className="text-[#00B5B5] font-bold text-xs tracking-[0.3em] uppercase">
              ESPECIALIDADES MÉDICAS
            </h4>
            <div className="w-2 h-2 rounded-full bg-[#00B5B5]"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-[#1a1a3a] mb-6 tracking-tighter max-w-3xl mx-auto">
            Nuestros Servicios
          </h2>
          <p className="text-gray-500 font-bold text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Ofrecemos atención médica especializada con profesionales calificados y tecnología de punta
          </p>
        </div>

        {/* Services Grid - 2x2 Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              style={{ transitionDelay: `${index * 100}ms` }}
              className={`reveal-zoom relative group overflow-hidden rounded-3xl shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] hover:shadow-[0_30px_80px_-15px_rgba(0,0,0,0.15)] transition-all duration-500`}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} -z-10`}></div>

              {/* Decorative Circle Background */}
              <div
                className="absolute -top-40 -right-40 w-[300px] h-[300px] rounded-full opacity-20 transition-all duration-700 group-hover:scale-110"
                style={{ backgroundColor: service.color }}
              ></div>

              {/* Content */}
              <div className="relative p-10 md:p-12 flex flex-col h-full min-h-[320px] justify-between">
                {/* Icon Container */}
                <div className="mb-8">
                  <div
                    className="w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 mb-6"
                    style={{ backgroundColor: service.color }}
                  >
                    <service.icon size={56} className="text-white" strokeWidth={1.5} />
                  </div>

                  {/* Service Name */}
                  <h3 className="text-2xl md:text-3xl font-black text-[#1a1a3a] mb-3 leading-tight group-hover:text-[#00B5B5] transition-colors">
                    {service.name}
                  </h3>

                  {/* Service Description */}
                  <p className="text-gray-600 font-semibold text-sm md:text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="pt-6 border-t-2 border-white/50">
                  <a
                    href={`https://wa.me/51955087853?text=${encodeURIComponent(service.wspMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#1a1a3a] font-black text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform hover:text-[#00B5B5]"
                  >
                    <span>Conocer más</span>
                    <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>

                {/* Hover Overlay Line */}
                <div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r transition-all duration-500 group-hover:h-2"
                  style={{
                    background: `linear-gradient(to right, ${service.color}, transparent)`,
                    width: '100%'
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 pt-16 border-t-2 border-gray-100 reveal">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-gray-600 font-bold text-base mb-8">
              ¿Necesitas más información sobre nuestros servicios?
            </p>
            <a
              href={`https://wa.me/51955087853?text=${encodeURIComponent('Hola PEREGRINAH, me gustaría agendar una consulta y conocer más sobre sus servicios.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-[#00B5B5] to-[#3B82F6] text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:shadow-[0_20px_40px_-10px_rgba(0,181,181,0.4)] transition-all duration-300 hover:scale-105"
            >
              Agendar Consulta
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
