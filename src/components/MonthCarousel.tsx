import { useState } from 'react';

const months = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const currentMonth = 2; // Marzo (0-indexed)

const gradients = [
  'from-blue-600 via-blue-500 to-cyan-600',
  'from-indigo-600 via-purple-500 to-pink-600',
  'from-emerald-500 via-teal-500 to-cyan-600',
  'from-green-500 via-emerald-500 to-teal-600',
  'from-yellow-500 via-orange-500 to-red-500',
  'from-orange-500 via-red-500 to-pink-600',
  'from-red-600 via-orange-600 to-yellow-500',
  'from-yellow-600 via-yellow-500 to-orange-500',
  'from-orange-400 via-amber-500 to-yellow-600',
  'from-amber-700 via-orange-600 to-red-700',
  'from-gray-600 via-slate-600 to-zinc-700',
  'from-blue-800 via-indigo-800 to-purple-900'
];

const icons = ['❄️', '💝', '🌸', '🌱', '🌺', '☀️', '🏖️', '🌻', '🍂', '🎃', '🦃', '🎄'];
const holidays = ['Año Nuevo', 'San Valentín', 'Equinoccio', 'Semana Santa', 'Día del Trabajo', 'Verano', 'Fiestas Patrias', 'Vacaciones', 'Otoño', 'Halloween', 'Acción de Gracias', 'Navidad'];
const events = [45, 32, 58, 41, 67, 89, 76, 82, 53, 49, 38, 72];
const cities = [12, 8, 15, 11, 18, 25, 22, 24, 16, 14, 10, 20];
const countries = [5, 4, 8, 6, 10, 15, 12, 14, 9, 7, 6, 11];

interface MonthCardProps {
  month: string;
  index: number;
  activeIndex: number;
  isCurrentMonth: boolean;
  onClick: () => void;
}

function MonthCard({ month, index, activeIndex, isCurrentMonth, onClick }: MonthCardProps) {
  let diff = index - activeIndex;
  
  if (diff > 6) diff -= 12;
  if (diff < -6) diff += 12;
  
  const getPositionClass = () => {
    if (diff === 0) return 'center';
    if (diff === -1) return 'left';
    if (diff === 1) return 'right';
    if (diff === -2) return 'far-left';
    if (diff === 2) return 'far-right';
    return 'hidden';
  };

  const position = getPositionClass();
  
  const positionClasses: Record<string, string> = {
    'far-left': 'scale-50 -translate-x-[130%] -rotate-12 opacity-40 z-10',
    'left': 'scale-75 -translate-x-[75%] -rotate-6 opacity-70 z-20',
    'center': 'scale-100 translate-x-0 rotate-0 opacity-100 z-30',
    'right': 'scale-75 translate-x-[75%] rotate-6 opacity-70 z-20',
    'far-right': 'scale-50 translate-x-[130%] rotate-12 opacity-40 z-10',
    'hidden': 'scale-50 opacity-0 z-0 pointer-events-none'
  };

  const isActive = index === activeIndex;

  if (position === 'hidden') return null;

  return (
    <div 
      className={`absolute transition-all duration-500 ease-out cursor-pointer ${positionClasses[position]} ${position === 'center' ? 'hover:translate-y-[-60px] hover:scale-105 z-40' : ''}`}
      style={{ 
        width: isCurrentMonth ? '320px' : '280px', 
        height: isCurrentMonth ? '440px' : '400px'
      }}
      onClick={onClick}
    >
      <div className={`
        relative w-full h-full rounded-[2.5rem] overflow-hidden
        bg-gradient-to-br ${gradients[index]}
        ${isCurrentMonth ? 'animate-pulse-glow border-2 border-indigo-400/60' : 'card-shadow'}
      `}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent" />
        
        {isCurrentMonth && (
          <div className="absolute top-3 left-3 z-20">
            <div className="bg-white/20 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-1.5 border border-white/30">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-white text-[10px] font-bold uppercase tracking-wider">Ahora</span>
            </div>
          </div>
        )}

        <div className="absolute top-3 right-3 z-20">
          <div className="glass-effect rounded-full w-10 h-10 flex items-center justify-center border border-white/20">
            <span className="text-white font-bold text-sm">{index + 1}</span>
          </div>
        </div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
          <div className={`${isCurrentMonth ? 'text-6xl mb-4 animate-float' : 'text-5xl mb-3'}`}>
            {icons[index]}
          </div>
          
          <h3 className={`text-white font-bold text-center leading-tight mb-2 ${isCurrentMonth ? 'text-4xl' : 'text-2xl'}`}>
            {month}
          </h3>
          
          <div className="glass-effect rounded-full px-3 py-1.5 mb-4">
            <span className="text-white/90 text-xs font-medium">{holidays[index]}</span>
          </div>

          <div className={`flex flex-col items-center gap-2 transition-all duration-500 ${isActive || isCurrentMonth ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex items-center gap-4 text-sm">
              <div className="text-center">
                <p className="text-white/60 text-[10px]">Eventos</p>
                <p className="text-white font-bold text-base">{events[index]}</p>
              </div>
              <div className="w-px h-6 bg-white/20"></div>
              <div className="text-center">
                <p className="text-white/60 text-[10px]">Ciudades</p>
                <p className="text-white font-bold text-base">{cities[index]}</p>
              </div>
              <div className="w-px h-6 bg-white/20"></div>
              <div className="text-center">
                <p className="text-white/60 text-[10px]">Países</p>
                <p className="text-white font-bold text-base">{countries[index]}</p>
              </div>
            </div>
            
            <button className="mt-4 bg-white text-gray-900 rounded-full px-6 py-2 font-bold text-xs hover:bg-gray-100 transition-colors shadow-lg">
              Ver Eventos
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
      </div>
    </div>
  );
}

export default function MonthCarousel() {
  const [activeIndex, setActiveIndex] = useState(currentMonth);

  const handleCardClick = (index: number) => {
    setActiveIndex(index);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % 12);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + 12) % 12);
  };

  const goToCurrentMonth = () => {
    setActiveIndex(currentMonth);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden font-['Inter']">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
        
        .bg-grid {
          background-image: 
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 30px rgba(99, 102, 241, 0.5), 0 0 60px rgba(99, 102, 241, 0.3); }
          50% { box-shadow: 0 0 50px rgba(99, 102, 241, 0.9), 0 0 100px rgba(99, 102, 241, 0.6); }
        }
        
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        
        .card-shadow {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), 
                      0 0 30px rgba(255,255,255,0.1);
        }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .perspective-1000 { perspective: 1000px; }
      `}</style>

      <div className="fixed inset-0 bg-grid pointer-events-none"></div>
      
      <div className="fixed top-20 left-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="fixed bottom-20 right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <header className="relative z-50 flex items-center justify-between px-4 md:px-8 py-6">
        <nav className="flex items-center gap-4 md:gap-8">
          <div className="flex items-center gap-2">
            <span className="text-2xl md:text-3xl">📅</span>
            <span className="font-bold text-lg md:text-xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">EventCalendar</span>
          </div>
        </nav>

        <div className="flex items-center gap-4">
          <button className="glass-effect rounded-full px-4 py-2 flex items-center gap-2 hover:bg-white/20 transition-all">
            <span className="text-yellow-400">✨</span>
            <span className="font-bold">2026</span>
          </button>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden md:flex items-center gap-2 glass-effect rounded-full px-4 py-2">
            <span className="text-green-400 text-sm">●</span>
            <span className="text-sm text-gray-300">Marzo 2026</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-600 flex items-center justify-center text-lg">
            👤
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-col items-center justify-end min-h-[100vh] px-4 pb-6">
        {/* Carousel Container with overflow hidden to clip cards */}
        <div className="relative w-full h-[550px] md:h-[600px] flex items-center justify-center overflow-hidden">
          {/* Gradient overlay to hide bottom half of cards */}
          <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/95 to-transparent z-30 pointer-events-none"></div>
          
          <button 
            onClick={prevSlide}
            className="absolute left-2 md:left-8 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95 border border-white/10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-2 md:right-8 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95 border border-white/10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="relative w-full h-full flex items-center justify-center perspective-1000">
            {months.map((month, index) => (
              <MonthCard
                key={index}
                month={month}
                index={index}
                activeIndex={activeIndex}
                isCurrentMonth={index === currentMonth}
                onClick={() => handleCardClick(index)}
              />
            ))}
          </div>

          <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-6">
            <div className="flex gap-2 flex-wrap justify-center px-4 max-w-md">
              {months.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleCardClick(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex 
                      ? 'bg-white w-8' 
                      : index === currentMonth 
                        ? 'bg-indigo-400 w-4' 
                        : 'bg-white/30 w-2 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            {activeIndex !== currentMonth && (
              <button 
                onClick={goToCurrentMonth}
                className="glass-effect border border-indigo-500/50 rounded-full px-6 py-3 flex items-center gap-2 text-indigo-300 hover:bg-indigo-500/20 transition-all animate-pulse"
              >
                <span>📍</span>
                <span className="font-medium">Volver a {months[currentMonth]}</span>
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
