import React, { useState, useEffect } from 'react';

const services = [
  { id: 'simple', name: 'Simple Wash', icon: 'waves', description: 'Exterior wash, tire dressing & windows', price: 25.00 },
  { id: 'engine', name: 'Special + Engine', icon: 'engineering', description: 'Simple wash plus detailed engine cleaning', price: 45.00 },
  { id: 'upholstery', name: 'Special + Upholstery', icon: 'airline_seat_recline_extra', description: 'Interior deep cleaning and stain removal', price: 75.00 },
  { id: 'wax', name: 'Waxing & Polishing', icon: 'auto_fix_high', description: 'High-grade wax for showroom shine', price: 60.00 },
  { id: 'ac', name: 'A/C Disinfection', icon: 'air', description: 'Eliminate bacteria and odors from A/C vents', price: 35.00 },
  { id: 'ceramic', name: 'Ceramic Coating', icon: 'shield', description: 'Ultimate long-term paint protection', price: 150.00 },
];

export default function ServiceSelection() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['simple']);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const totalPrice = selectedIds.reduce((sum, id) => {
    const service = services.find((s) => s.id === id);
    return sum + (service?.price || 0);
  }, 0);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('lavaBot_selectedServices', JSON.stringify(selectedIds));
    localStorage.setItem('lavaBot_totalPrice', totalPrice.toString());
    // Dispatch custom event for same-tab updates
    window.dispatchEvent(new CustomEvent('lavaBot:priceUpdated'));
  }, [selectedIds, totalPrice]);

  return (
    <div className="flex flex-col gap-6 pb-32">
      <div className="flex flex-col gap-4">
        {services.map((service) => {
          const isSelected = selectedIds.includes(service.id);
          return (
            <label
              key={service.id}
              className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all cursor-pointer group ${
                isSelected
                  ? 'border-[#1152d4] bg-[#1152d4]/5 shadow-lg shadow-[#1152d4]/10'
                  : 'border-slate-200 dark:border-slate-700 hover:border-[#1152d4]/50 bg-white dark:bg-slate-900/50 hover:shadow-md'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl shrink-0 transition-all ${
                  isSelected ? 'bg-[#1152d4] text-white shadow-lg shadow-[#1152d4]/30' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}>
                  <span className="material-symbols-outlined text-2xl">{service.icon}</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{service.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{service.description}</p>
                  <p className="text-[#1152d4] font-bold mt-1 text-lg">${service.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="relative flex items-center">
                <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
                  isSelected 
                    ? 'bg-[#1152d4] border-[#1152d4]' 
                    : 'border-slate-300 dark:border-slate-600'
                }`}>
                  {isSelected && (
                    <span className="material-symbols-outlined text-white text-sm">check</span>
                  )}
                </div>
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleService(service.id)}
                  className="sr-only"
                />
              </div>
            </label>
          );
        })}
      </div>

      {/* WhatsApp Notifications */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="size-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <span className="material-symbols-outlined text-2xl">chat</span>
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white">WhatsApp Notifications</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Get real-time updates on your service status</p>
          </div>
        </div>
        <button className="w-full md:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40">
          <span className="material-symbols-outlined text-xl">notifications_active</span>
          Activate
        </button>
      </div>
    </div>
  );
}
