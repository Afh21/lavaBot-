import { useState } from 'react';

type Season = 'winter' | 'spring' | 'summer' | 'autumn' | 'christmas';

const months: { month: string; emoji: string; season: Season; events: number; cities: number; countries: number; holiday: string }[] = [
  { month: 'Enero', emoji: '❄️', season: 'winter', events: 45, cities: 12, countries: 5, holiday: 'Año Nuevo' },
  { month: 'Febrero', emoji: '❤️', season: 'winter', events: 38, cities: 10, countries: 4, holiday: 'San Valentín' },
  { month: 'Marzo', emoji: '🍀', season: 'spring', events: 52, cities: 15, countries: 8, holiday: 'Día de la Mujer' },
  { month: 'Abril', emoji: '🐰', season: 'spring', events: 48, cities: 14, countries: 7, holiday: 'Semana Santa' },
  { month: 'Mayo', emoji: '🌸', season: 'spring', events: 55, cities: 16, countries: 9, holiday: 'Día del Trabajo' },
  { month: 'Junio', emoji: '🏖️', season: 'summer', events: 72, cities: 20, countries: 12, holiday: 'Verano' },
  { month: 'Julio', emoji: '🎆', season: 'summer', events: 85, cities: 22, countries: 15, holiday: 'Festas Patrias' },
  { month: 'Agosto', emoji: '🌞', season: 'summer', events: 78, cities: 21, countries: 14, holiday: 'Vacaciones' },
  { month: 'Septiembre', emoji: '🍂', season: 'autumn', events: 42, cities: 13, countries: 6, holiday: 'Independencia' },
  { month: 'Octubre', emoji: '🎃', season: 'autumn', events: 58, cities: 18, countries: 10, holiday: 'Halloween' },
  { month: 'Noviembre', emoji: '🦃', season: 'autumn', events: 35, cities: 11, countries: 5, holiday: 'Black Friday' },
  { month: 'Diciembre', emoji: '🎄', season: 'christmas', events: 92, cities: 25, countries: 20, holiday: 'Navidad' },
];

const seasonGradients = {
  winter: 'from-blue-500 via-indigo-600 to-blue-700',
  spring: 'from-green-400 via-emerald-500 to-teal-600',
  summer: 'from-yellow-400 via-orange-500 to-amber-600',
  autumn: 'from-amber-500 via-orange-600 to-red-600',
  christmas: 'from-purple-500 via-red-600 to-pink-600',
};

const seasonBgGradients = {
  winter: 'bg-gradient-to-br from-blue-900/80 to-indigo-900/80',
  spring: 'bg-gradient-to-br from-green-900/80 to-emerald-900/80',
  summer: 'bg-gradient-to-br from-yellow-900/80 to-orange-900/80',
  autumn: 'bg-gradient-to-br from-amber-900/80 to-red-900/80',
  christmas: 'bg-gradient-to-br from-purple-900/80 to-pink-900/80',
};

export default function EventsCarousel() {
  const [activeIndex, setActiveIndex] = useState(2);
  const currentMonth = 2;

  const getCardStyle = (index: number) => {
    const diff = index - activeIndex;
    const totalSlides = months.length;
    const normalizedDiff = ((diff % totalSlides) + totalSlides) % totalSlides;
    
    let scale = 1;
    let rotateY = 0;
    let translateX = 0;
    let translateZ = 0;
    let opacity = 1;
    let zIndex = 10;

    if (normalizedDiff === 0) {
      scale = 1;
      rotateY = 0;
      translateX = 0;
      translateZ = 0;
      zIndex = 20;
    } else if (normalizedDiff === 1) {
      scale = 0.85;
      rotateY = -25;
      translateX = 140;
      translateZ = -80;
      zIndex = 15;
    } else if (normalizedDiff === totalSlides - 1) {
      scale = 0.85;
      rotateY = 25;
      translateX = -140;
      translateZ = -80;
      zIndex = 15;
    } else if (normalizedDiff === 2) {
      scale = 0.7;
      rotateY = -45;
      translateX = 260;
      translateZ = -150;
      zIndex = 10;
      opacity = 0.8;
    } else if (normalizedDiff === totalSlides - 2) {
      scale = 0.7;
      rotateY = 45;
      translateX = -260;
      translateZ = -150;
      zIndex = 10;
      opacity = 0.8;
    } else {
      opacity = 0;
      zIndex = 0;
    }

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) scale(${scale}) rotateY(${rotateY}deg)`,
      opacity,
      zIndex,
      transition: 'all 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      transformStyle: 'preserve-3d' as const,
      perspective: '1000px',
    };
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + months.length) % months.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % months.length);
  };

  const goToCurrent = () => {
    setActiveIndex(currentMonth);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-['Inter'] overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
      `}</style>
      
      {/* Background Grid */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />

      {/* Floating Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Header */}
      <header className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-white font-bold">public</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight">GlobalEvents</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Eventos</a>
          <a href="#" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Calendario</a>
          <a href="#" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Destinos</a>
          <a href="#" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Contacto</a>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="Buscar eventos..." 
              className="w-64 px-4 py-2.5 pl-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-white/40">search</span>
          </div>

          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-bold cursor-pointer hover:scale-105 transition-transform">
            JD
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-100px)] px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            Eventos <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Globales</span>
          </h1>
          <p className="text-white/60 text-lg">Descubre los mejores eventos del año</p>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full max-w-5xl h-[500px] carousel-3d-container">
          {/* Cards */}
          <div className="relative w-full h-full flex items-center justify-center carousel-3d-container">
            {months.map((item, index) => {
              const isCurrentMonth = index === currentMonth;
              const isActive = index === activeIndex;
              const style = getCardStyle(index);

              return (
                <div
                  key={index}
                  className="absolute cursor-pointer carousel-3d-item"
                  style={style}
                  onClick={() => setActiveIndex(index)}
                >
                  <div className={`
                    relative w-[260px] h-[360px] md:w-[300px] md:h-[400px] 
                    rounded-[2.5rem] overflow-hidden
                    bg-gradient-to-br ${seasonGradients[item.season]}
                    ${isCurrentMonth ? 'border-2 border-indigo-400/60 animate-pulse-glow' : ''}
                    transition-all duration-500
                    ${isCurrentMonth ? 'shadow-[0_0_60px_rgba(99,102,241,0.5)]' : 'shadow-lg'}
                  `}>
                    {/* Card Content */}
                    <div className={`w-full h-full ${seasonBgGradients[item.season]} p-6 flex flex-col`}>
                      {/* Badge Month Number */}
                      <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                        <span className="text-xs font-bold">{index + 1}</span>
                      </div>

                      {/* Badge "AHORA" for current month */}
                      {isCurrentMonth && (
                        <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-indigo-500/80 backdrop-blur-md border border-indigo-400/50 flex items-center gap-2">
                          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                          <span className="text-xs font-bold">AHORA</span>
                        </div>
                      )}

                      {/* Emoji Icon */}
                      <div className="flex-1 flex items-center justify-center">
                        <span 
                          className={`text-8xl md:text-9xl filter drop-shadow-lg ${isCurrentMonth ? 'animate-float' : ''}`}
                          style={{ textShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
                        >
                          {item.emoji}
                        </span>
                      </div>

                      {/* Month Name */}
                      <div className="text-center mb-4">
                        <h3 className="text-2xl font-extrabold">{item.month}</h3>
                      </div>

                      {/* Holiday Badge */}
                      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                        <span className="text-xs font-semibold">{item.holiday}</span>
                      </div>

                      {/* Stats - Only visible on active card */}
                      {isActive && (
                        <div className="mt-auto space-y-2 animate-fade-in">
                          <div className="flex justify-between text-xs">
                            <span className="text-white/60">Eventos</span>
                            <span className="font-bold">{item.events}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-white/60">Ciudades</span>
                            <span className="font-bold">{item.cities}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-white/60">Países</span>
                            <span className="font-bold">{item.countries}</span>
                          </div>
                          
                          <button className="w-full mt-4 py-3 bg-white text-black font-bold text-sm rounded-xl hover:bg-white/90 transition-colors">
                            Ver Eventos
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:translate-x-0 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:scale-110 hover:bg-white/20 transition-all"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button 
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-0 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:scale-110 hover:bg-white/20 transition-all"
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {months.map((_, index) => {
            const isActive = index === activeIndex;
            const isCurrent = index === currentMonth;
            
            return (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`
                  rounded-full transition-all duration-300
                  ${isActive ? 'w-8 bg-white' : isCurrent ? 'w-4 bg-indigo-400' : 'w-2 bg-white/30'}
                `}
                style={{ height: '8px' }}
              />
            );
          })}
        </div>

        {/* Back to Current Button */}
        {activeIndex !== currentMonth && (
          <button 
            onClick={goToCurrent}
            className="mt-6 px-6 py-2.5 rounded-full bg-indigo-500/20 border border-indigo-400/50 text-indigo-300 font-semibold text-sm hover:bg-indigo-500/30 transition-colors"
          >
            Volver a {months[currentMonth].month}
          </button>
        )}
      </main>
    </div>
  );
}
