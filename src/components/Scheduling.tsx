import React, { useState, useEffect } from 'react';

const timeSlots = {
  morning: ['08:00 AM', '09:30 AM', '11:00 AM', '11:45 AM'],
  afternoon: ['01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'],
};

const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export default function Scheduling() {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today);
  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [totalPrice, setTotalPrice] = useState(25.00);
  const [selectedServices, setSelectedServices] = useState<string[]>(['Simple Wash']);
  const [vehicleType, setVehicleType] = useState('Carro');

  // Load data from localStorage
  useEffect(() => {
    const savedServices = localStorage.getItem('lavaBot_selectedServices');
    const savedPrice = localStorage.getItem('lavaBot_totalPrice');
    const savedVehicle = localStorage.getItem('lavaBot_selectedVehicle');
    
    if (savedServices) {
      const serviceIds = JSON.parse(savedServices);
      const serviceNames: Record<string, string> = {
        'simple': 'Simple Wash',
        'engine': 'Special + Engine',
        'upholstery': 'Special + Upholstery',
        'wax': 'Waxing & Polishing',
        'ac': 'A/C Disinfection',
        'ceramic': 'Ceramic Coating'
      };
      setSelectedServices(serviceIds.map((id: string) => serviceNames[id] || id));
    }
    if (savedPrice) setTotalPrice(parseFloat(savedPrice));
    if (savedVehicle) setVehicleType(savedVehicle);
  }, []);

  // Save scheduling data
  useEffect(() => {
    localStorage.setItem('lavaBot_selectedDate', selectedDate.toISOString());
    localStorage.setItem('lavaBot_selectedTime', selectedTime);
  }, [selectedDate, selectedTime]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();

    const daysArray = [];
    for (let i = 0; i < firstDay; i++) {
      daysArray.push(null);
    }
    for (let i = 1; i <= days; i++) {
      daysArray.push(new Date(year, month, i));
    }
    return daysArray;
  };

  const days = getDaysInMonth(currentMonth);

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const isSelected = (date: Date | null) => {
    if (!date) return false;
    return date.getDate() === selectedDate.getDate() &&
           date.getMonth() === selectedDate.getMonth() &&
           date.getFullYear() === selectedDate.getFullYear();
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-32">
      {/* Left Column: Calendar & Time */}
      <div className="lg:col-span-7 space-y-8">
        {/* Calendar */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
              <span className="material-symbols-outlined text-[#1152d4]">calendar_month</span>
              Seleccionar Fecha
            </h3>

            <div className="flex items-center gap-2">
              <button
                onClick={prevMonth}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">chevron_left</span>
              </button>

              <span className="text-sm font-bold text-slate-900 dark:text-white min-w-[140px] text-center capitalize">
                {currentMonth.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
              </span>

              <button
                onClick={nextMonth}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">chevron_right</span>
              </button>
            </div>
          </div>

          <div className="w-full max-w-[380px] mx-auto">
            <div className="grid grid-cols-7 mb-3 text-center">
              {daysOfWeek.map(day => (
                <div key={day} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-2 justify-items-center">
              {days.map((date, idx) => (
                <div key={idx} className="w-full flex justify-center">
                  {date ? (
                    <button
                      onClick={() => setSelectedDate(date)}
                      className={`
                        w-10 h-10 flex items-center justify-center rounded-xl text-sm font-semibold transition-all
                        ${isSelected(date)
                          ? 'bg-[#1152d4] text-white shadow-lg shadow-[#1152d4]/30 ring-2 ring-[#1152d4] ring-offset-2 ring-offset-white dark:ring-offset-slate-900'
                          : isToday(date)
                            ? 'bg-[#1152d4]/10 text-[#1152d4] font-bold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}
                      `}
                    >
                      {date.getDate()}
                    </button>
                  ) : (
                    <div className="w-10 h-10"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Time Slots */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-[#1152d4]">schedule</span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Seleccionar Hora</h3>
          </div>
          
          <div className="space-y-6">
            {(['morning', 'afternoon'] as const).map((period) => (
              <div key={period}>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">
                  {period === 'morning' ? 'Mañana' : 'Tarde'}
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {timeSlots[period].map((time) => {
                    const isUnavailable = time === '11:45 AM';
                    return (
                      <button
                        key={time}
                        disabled={isUnavailable}
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 px-4 rounded-xl border-2 transition-all text-sm font-medium ${
                          isUnavailable
                            ? 'bg-slate-100 dark:bg-slate-800/50 text-slate-400 cursor-not-allowed border-slate-200 dark:border-slate-800'
                            : (selectedTime === time
                                ? 'border-[#1152d4] bg-[#1152d4] text-white font-bold shadow-lg shadow-[#1152d4]/30'
                                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#1152d4]/50 hover:shadow-md')
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Right Column: Summary */}
      <div className="lg:col-span-5">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden sticky top-28 shadow-xl">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#1152d4]">receipt_long</span>
              Resumen de Reserva
            </h3>
          </div>
          
          <div className="p-6 space-y-6">
            {/* Vehicle Info */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#1152d4]/10 flex items-center justify-center text-[#1152d4]">
                <span className="material-symbols-outlined">directions_car</span>
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Vehículo</p>
                <h4 className="font-bold text-slate-900 dark:text-white capitalize">{vehicleType}</h4>
              </div>
            </div>

            {/* Services */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#1152d4]/10 flex items-center justify-center text-[#1152d4]">
                <span className="material-symbols-outlined">local_car_wash</span>
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Servicios</p>
                <div className="space-y-1">
                  {selectedServices.map((service, idx) => (
                    <h4 key={idx} className="font-bold text-slate-900 dark:text-white text-sm">{service}</h4>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-[#1152d4]">${totalPrice.toFixed(2)}</p>
              </div>
            </div>

            <hr className="border-slate-200 dark:border-slate-800"/>

            {/* Date & Time */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                  <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                  <span className="text-sm font-medium">Fecha</span>
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {selectedDate.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                  <span className="material-symbols-outlined text-[20px]">alarm</span>
                  <span className="text-sm font-medium">Hora</span>
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{selectedTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                  <span className="material-symbols-outlined text-[20px]">location_on</span>
                  <span className="text-sm font-medium">Ubicación</span>
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white">EcoWash Centro</span>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-[#1152d4]/10 rounded-xl p-4 flex items-start gap-3 border border-[#1152d4]/20">
              <span className="material-symbols-outlined text-[#1152d4] mt-0.5">info</span>
              <p className="text-xs text-[#1152d4] leading-relaxed">
                Recibirá un correo de confirmación una vez finalizada su reserva. No se aplicarán cargos hasta después del servicio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
