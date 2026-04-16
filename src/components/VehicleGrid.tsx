import React, { useState, useEffect, useRef } from 'react';

const vehicles = [
  { id: 'car', name: 'Carro', icon: 'directions_car', description: 'Sedán / SUV / Hatchback' },
  { id: 'moto', name: 'Moto', icon: 'two_wheeler', description: 'Motorcycle' },
  { id: 'bike', name: 'Cicla', icon: 'pedal_bike', description: 'Bicycle' },
  { id: 'rickshaw', name: 'Trimoto', icon: 'electric_rickshaw', description: '3 Wheelers' },
  { id: 'truck', name: 'Camión', icon: 'local_shipping', description: 'Heavy Truck' },
];

export default function VehicleGrid() {
  const [selected, setSelected] = useState<string>('car');
  const [isHydrated, setIsHydrated] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<HTMLButtonElement[]>([]);

  // Hydration y persistir selección en localStorage
  useEffect(() => {
    const saved = localStorage.getItem('lavaBot_selectedVehicle');
    if (saved && vehicles.some((v) => v.id === saved)) {
      setSelected(saved);
    } else {
      // Si no hay nada guardado o es inválido, seleccionar 'car' por defecto
      setSelected('car');
      localStorage.setItem('lavaBot_selectedVehicle', 'car');
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('lavaBot_selectedVehicle', selected);
    // Vibrar si el navegador lo permite
    if ('vibrate' in navigator) {
      (navigator as any).vibrate(50);
    }
    // Enfocar el botón seleccionado
    const idx = vehicles.findIndex((v) => v.id === selected);
    if (buttonRefs.current[idx]) {
      buttonRefs.current[idx].focus();
    }
  }, [selected]);

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-24"
      role="radiogroup"
      aria-label="Seleccione el tipo de vehículo"
    >
      {vehicles.map((vehicle, index) => {
        const isSelected = selected === vehicle.id;
        return (
          <button
            key={vehicle.id}
            ref={(el) => (buttonRefs.current[index] = el as HTMLButtonElement)}
            role="radio"
            aria-checked={isSelected}
            aria-label={`Select ${vehicle.name}`}
            tabIndex={isSelected ? 0 : -1}
            data-vehicle={vehicle.id}
            onClick={() => setSelected(vehicle.id)}
            className={`relative flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all focus:outline-none ${
              isSelected
                ? 'bg-white dark:bg-slate-900 border-[#1152d4] ring-4 ring-[#1152d4]/20 shadow-lg shadow-[#1152d4]/10'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-[#1152d4]/50 hover:shadow-md'
            }`}
          >
            {/* Indicador de selección */}
            {isSelected && (
              <span className="absolute top-2 right-2 flex items-center justify-center w-6 h-6 bg-[#1152d4] text-white rounded-full">
                <span className="material-symbols-outlined text-sm">check</span>
              </span>
            )}
            <span
              className={`material-symbols-outlined text-4xl mb-3 transition-colors ${
                isSelected ? 'text-[#1152d4]' : 'text-slate-400 group-hover:text-[#1152d4]'
              }`}
              aria-hidden="true"
            >
              {vehicle.icon}
            </span>
            <h3 className={`font-bold text-lg ${isSelected ? 'text-[#1152d4]' : 'text-slate-900 dark:text-white'}`}>{vehicle.name}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center">{vehicle.description}</p>
          </button>
        );
      })}
      {/* Live region para lectores de pantalla */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        Vehículo seleccionado: {selected}
      </div>
    </div>
  );
}
