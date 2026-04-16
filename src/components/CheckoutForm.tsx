import React, { useState, useEffect } from 'react';

export default function CheckoutForm() {
  const [totalPrice, setTotalPrice] = useState(25.00);
  const [selectedServices, setSelectedServices] = useState<string[]>(['Simple Wash']);
  const [vehicleType, setVehicleType] = useState('Carro');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Load data from localStorage
  useEffect(() => {
    const savedServices = localStorage.getItem('lavaBot_selectedServices');
    const savedPrice = localStorage.getItem('lavaBot_totalPrice');
    const savedVehicle = localStorage.getItem('lavaBot_selectedVehicle');
    const savedDate = localStorage.getItem('lavaBot_selectedDate');
    const savedTime = localStorage.getItem('lavaBot_selectedTime');
    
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
    if (savedDate) {
      const date = new Date(savedDate);
      setSelectedDate(date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }));
    }
    if (savedTime) setSelectedTime(savedTime);
  }, []);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      localStorage.setItem('lavaBot_paymentComplete', 'true');
      localStorage.setItem('lavaBot_orderId', 'CW-' + Math.floor(1000 + Math.random() * 9000));
      window.location.href = '/tracking';
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-24">
      {/* Left Column: Order Summary */}
      <div className="flex flex-col gap-6">
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1152d4]">receipt_long</span>
            Resumen del Pedido
          </h2>
          
          <div className="space-y-4">
            {/* Vehicle */}
            <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <div className="size-12 rounded-xl bg-[#1152d4]/10 flex items-center justify-center text-[#1152d4]">
                <span className="material-symbols-outlined">directions_car</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white capitalize">{vehicleType}</p>
                <p className="text-xs text-slate-500">Vehículo seleccionado</p>
              </div>
            </div>

            {/* Services */}
            <div className="space-y-2">
              {selectedServices.map((service, idx) => (
                <div key={idx} className="flex items-center justify-between py-2">
                  <span className="text-slate-600 dark:text-slate-400">{service}</span>
                </div>
              ))}
            </div>

            {/* Date & Time */}
            <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <div className="size-12 rounded-xl bg-[#1152d4]/10 flex items-center justify-center text-[#1152d4]">
                <span className="material-symbols-outlined">calendar_today</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{selectedDate}</p>
                <p className="text-xs text-slate-500">{selectedTime}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Express Checkout */}
        <section>
          <h3 className="text-slate-900 dark:text-white text-lg font-bold mb-4">Pago Express</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 bg-black text-white py-4 px-4 rounded-xl font-bold border border-slate-700 hover:bg-slate-900 transition-all hover:shadow-lg">
              <span className="material-symbols-outlined text-xl">apple</span>
              Pay
            </button>
            <button className="flex items-center justify-center gap-2 bg-white text-slate-900 py-4 px-4 rounded-xl font-bold border-2 border-slate-200 hover:border-[#1152d4] hover:shadow-lg transition-all">
              <span className="material-symbols-outlined text-xl text-[#4285F4]">payments</span>
              Pay
            </button>
          </div>
        </section>

        {/* Total */}
        <div className="p-6 bg-gradient-to-r from-[#1152d4]/10 to-[#1152d4]/5 rounded-2xl border border-[#1152d4]/20">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-600 dark:text-slate-400">Subtotal</span>
            <span className="text-slate-900 dark:text-white font-bold">${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-slate-600 dark:text-slate-400">Eco-Fee</span>
            <span className="text-slate-900 dark:text-white font-bold">$0.00</span>
          </div>
          <div className="border-t border-[#1152d4]/20 pt-4 flex justify-between items-center">
            <span className="text-lg font-bold text-slate-900 dark:text-white">Total</span>
            <span className="text-3xl font-black text-[#1152d4]">${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Right Column: Card Details */}
      <div className="flex flex-col gap-6">
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1152d4]">credit_card</span>
            Detalles de Tarjeta
          </h3>
          
          <form onSubmit={handlePayment} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Nombre del Titular</label>
              <input
                className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl py-4 px-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#1152d4] focus:border-[#1152d4] outline-none transition-all"
                placeholder="Juan Pérez"
                type="text"
                required
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Número de Tarjeta</label>
              <div className="relative">
                <input
                  className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl py-4 px-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#1152d4] focus:border-[#1152d4] outline-none transition-all pr-12"
                  placeholder="0000 0000 0000 0000"
                  type="text"
                  maxLength={19}
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">credit_card</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Fecha Exp.</label>
                <input
                  className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl py-4 px-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#1152d4] focus:border-[#1152d4] outline-none transition-all"
                  placeholder="MM/YY"
                  type="text"
                  maxLength={5}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">CVV</label>
                <input
                  className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl py-4 px-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#1152d4] focus:border-[#1152d4] outline-none transition-all"
                  placeholder="123"
                  type="text"
                  maxLength={4}
                  required
                />
              </div>
            </div>
            
            <div className="flex items-center gap-3 mt-2">
              <input 
                className="w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-[#1152d4] focus:ring-[#1152d4]" 
                type="checkbox"
                id="saveCard"
              />
              <label htmlFor="saveCard" className="text-sm text-slate-600 dark:text-slate-400">Guardar tarjeta para futuros pagos</label>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-[#1152d4] hover:bg-[#1152d4]/90 disabled:bg-slate-400 text-white font-bold py-5 px-6 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#1152d4]/25 mt-4"
            >
              {isProcessing ? (
                <>
                  <span className="material-symbols-outlined animate-spin">refresh</span>
                  Procesando...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined">lock</span>
                  Confirmar y Pagar ${totalPrice.toFixed(2)}
                </>
              )}
            </button>
          </form>
        </section>

        {/* Security Badges */}
        <div className="flex items-center justify-center gap-6 text-slate-400">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">verified_user</span>
            <span className="text-xs font-medium">SSL Seguro</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">shield</span>
            <span className="text-xs font-medium">256-bit</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">lock</span>
            <span className="text-xs font-medium">Encriptado</span>
          </div>
        </div>
      </div>
    </div>
  );
}
