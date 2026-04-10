import React from 'react';
import { Sparkles, ShieldCheck, Award, ArrowRight, CircleDot } from 'lucide-react';
import { WSP_LINK } from '../constants';
import InfoCards from './InfoCards';
import { useReveal } from '../hooks/useReveal';

const Hero: React.FC = () => {
  const revealRef = useReveal();

  return (
    <section ref={revealRef} className="relative w-full bg-gradient-to-br from-[#5B9FE8] via-[#4E8BC8] to-[#2F4370] overflow-hidden flex flex-col">
      {/* Dynamic Background Decorations - Premium Accents */}
      <div className="absolute top-0 right-0 w-[55%] h-full bg-gradient-to-br from-[#f0f9fa] to-white -z-10 skew-x-[-8deg] translate-x-1/4"></div>

      {/* Decorative Gradient Glows - Large and Visible */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#00B5B5]/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 left-0 w-[700px] h-[700px] bg-[#00D4FF]/15 rounded-full blur-[140px] -z-10 animate-[pulse_4s_ease-in-out_infinite_1s]"></div>

      {/* Floating Icon - More Visible */}
      <div className="absolute bottom-40 right-[10%] opacity-30 transition-all duration-1000 hidden lg:block">
         <CircleDot size={200} className="text-[#00B5B5] animate-[spin_20s_linear_infinite]" strokeWidth={1} />
      </div>

      {/* Decorative Shapes - Visible Borders */}
      <div className="absolute top-20 left-[5%] w-[60px] h-[60px] border-2 border-[#00B5B5]/40 rounded-lg rotate-45 animate-[float_8s_ease-in-out_infinite]"></div>
      <div className="absolute top-1/3 right-[5%] w-[80px] h-[80px] border-2 border-[#00B5B5]/35 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 left-[20%] w-[100px] h-[100px] border-2 border-[#00B5B5]/25 rounded-lg -rotate-45 opacity-80"></div>

      {/* Floating Shapes with Strong Borders */}
      <div className="absolute top-1/4 right-1/4 w-[120px] h-[120px] border-[2px] border-[#00F5FF]/35 rounded-full animate-[float_12s_ease-in-out_infinite]"></div>
      <div className="absolute bottom-1/3 right-[8%] w-[150px] h-[150px] border-2 border-dashed border-[#00B5B5]/30 rounded-3xl animate-[spin_30s_linear_infinite_reverse]"></div>
      <div className="absolute top-1/2 left-[10%] w-[90px] h-[90px] bg-[#00B5B5]/15 rounded-full animate-[pulse_5s_ease-in-out_infinite]"></div>

      {/* Large Glow Effects */}
      <div className="absolute top-1/2 left-1/3 w-[450px] h-[450px] bg-[#00B5B5]/15 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="absolute top-2/3 right-1/4 w-[350px] h-[350px] bg-[#5B9FE8]/18 rounded-full blur-[90px] -z-10 animate-[pulse_4s_ease-in-out_infinite_0.5s]"></div>
      <div className="absolute -top-40 right-1/3 w-[400px] h-[400px] bg-[#00D4FF]/14 rounded-full blur-[100px] -z-10 animate-[float_15s_ease-in-out_infinite_-2s]"></div>

      {/* Decorative Lines - More Visible */}
      <div className="absolute top-1/4 left-0 w-[250px] h-[2px] bg-gradient-to-r from-transparent to-[#00B5B5]/50"></div>
      <div className="absolute bottom-1/3 right-0 w-[300px] h-[2px] bg-gradient-to-l from-transparent to-[#00B5B5]/45"></div>
      <div className="absolute top-1/2 right-[15%] w-[350px] h-[2px] bg-gradient-to-l from-[#00B5B5]/40 to-transparent"></div>
      <div className="absolute bottom-1/4 left-1/3 w-[320px] h-[2px] bg-gradient-to-r from-transparent via-[#00F5FF]/50 to-transparent"></div>

      {/* Corner Accent Shapes */}
      <div className="absolute top-0 left-1/2 w-[2px] h-[150px] bg-gradient-to-b from-[#00B5B5]/40 to-transparent"></div>
      <div className="absolute bottom-0 right-1/3 w-[2px] h-[180px] bg-gradient-to-t from-[#00B5B5]/35 to-transparent"></div>
      <div className="absolute top-1/3 left-0 w-[200px] h-[2px] bg-gradient-to-r from-[#00F5FF]/40 to-transparent"></div>

      {/* Additional Glow Orbs */}
      <div className="absolute top-1/3 right-1/3 w-[280px] h-[280px] bg-[#00B5B5]/12 rounded-full blur-[110px] -z-10 opacity-70"></div>

      {/* Top Hero Content */}
      <div className="container mx-auto px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-center pt-24 pb-12 md:pb-16 lg:pb-20 relative">
        
        {/* Right Side: Model Image & Decorations - SIGNIFICANTLY LARGER & MORE AESTHETIC */}
        <div className="w-full md:w-[52%] flex justify-center md:justify-end items-center order-2 md:order-2 relative reveal-zoom">
          <div className="relative w-full max-w-[750px] group">
            {/* Elegant Floating Frame Accent */}
            <div className="absolute -inset-6 border-[1px] border-[#00B5B5]/30 rounded-[2.5rem] -z-10 translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-1000"></div>

            {/* Additional Frame Layers */}
            <div className="absolute -inset-10 border-[1px] border-[#00B5B5]/15 rounded-[3rem] -z-20 opacity-50 group-hover:opacity-70 transition-opacity duration-1000"></div>
            <div className="absolute -inset-14 border-[1px] border-[#00B5B5]/10 rounded-[3.5rem] -z-20 opacity-30"></div>
            
            {/* The Image - Premium Presentation */}
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(26,26,58,0.25)] bg-white border-4 border-white">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fdf0fcc6df8444b6dbbe95270422fff6c%2F24f0206d7115456fab4699c51aafb3d3?format=webp&width=800&height=1200"
                alt="Clínica PEREGRINAH - Equipo Médico"
                className="w-full h-auto object-cover block transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a3a]/30 via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Glassmorphic "Experience" Badge - Refined Aesthetic */}
            <div className="absolute -bottom-10 -right-6 lg:-right-12 backdrop-blur-xl bg-white/80 p-8 rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.12)] border border-white z-20 flex items-center gap-5 animate-float">
              <div className="bg-[#00B5B5] p-4 rounded-2xl text-white shadow-lg shadow-[#00B5B5]/30">
                <Award size={32} />
              </div>
              <div>
                <div className="text-2xl font-black text-[#1a1a3a] leading-none mb-1">+11 Años</div>
                <div className="text-[10px] font-black text-[#00B5B5] uppercase tracking-[0.2em]">Trayectoria</div>
              </div>
            </div>

            {/* Aesthetic Tech Icon */}
            <div className="absolute -top-12 -left-12 text-[#00B5B5]/5 rotate-12 pointer-events-none">
               <ShieldCheck size={180} strokeWidth={0.5} />
            </div>
          </div>
        </div>

        {/* Left Side: Text & Headline - Spacing Refined */}
        <div className="w-full md:w-[48%] flex flex-col items-start text-left mb-20 md:mb-0 md:pr-8 lg:pr-12 z-10 order-1 md:order-1">
          <div className="reveal-left">
            <div className="flex items-center gap-4 mb-10 group cursor-default">
              <span className="flex h-3 w-3 rounded-full bg-white relative">
                <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-75"></span>
              </span>
              <h4 className="text-white font-black text-[10px] md:text-[12px] tracking-[0.5em] uppercase border-b border-white/20 pb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                TU SALUD ES NUESTRA PRIORIDAD
              </h4>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-[90px] font-black text-white leading-[0.95] mb-12 tracking-tighter drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
              PEREGRINAH <br />
              <span className="text-[#00F5FF] drop-shadow-[0_0_20px_rgba(0,245,255,0.4)]">
                Salud y bienestar.
              </span>
            </h1>
          </div>
          
          <div className="max-w-xl space-y-8 mb-14 reveal-left delay-100">
            <p className="text-white font-bold text-base md:text-lg leading-relaxed tracking-wide uppercase opacity-100 border-l-[3px] border-white pl-8 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              Ginecología, Medicina General y Ecografía. <br className="hidden lg:block"/>
              Tu salud y bienestar en manos expertas.
            </p>
            <div className="flex flex-wrap gap-5">
              {['Profesionales Calificados', 'Tecnología Moderna', 'Atención Personalizada'].map((tag) => (
                <div key={tag} className="flex items-center gap-2 group">
                  <div className="w-2 h-2 rounded-full bg-white group-hover:scale-150 transition-transform"></div>
                  <span className="text-[11px] font-black text-white tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">{tag}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex items-center reveal-left delay-200">
            <a
              href={WSP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden bg-white text-[#1A3A7C] px-12 py-6 rounded-2xl font-black text-[12px] tracking-[0.3em] uppercase hover:bg-[#00B5B5] hover:text-white transition-all flex items-center gap-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] hover:shadow-[#00B5B5]/40 group"
            >
              <span className="relative z-10">AGENDAR MI CITA</span>
              <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-3" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Info Cards Integrated - Overlap Refined */}
      <div className="w-full relative z-30 md:mt-2 lg:mt-4 reveal pb-12">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <InfoCards />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-15px) translateX(5px); }
        }
        @keyframes floatLarge {
          0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); }
          50% { transform: translateY(-20px) translateX(10px) rotate(5deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: textGradient 5s linear infinite;
        }
        @keyframes textGradient {
          to { background-position: 200% center; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}} />
    </section>
  );
};

export default Hero;
