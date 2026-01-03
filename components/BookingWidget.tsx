
import React, { useState, useMemo } from 'react';
import { SERVICES, BUSINESS_INFO } from '../constants';

interface BookingWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingWidget: React.FC<BookingWidgetProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'date' | 'details' | 'success'>('date');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', serviceId: SERVICES[0].id });

  const daysInMonth = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const days = new Array(31).fill(null).map((_, i) => new Date(year, month, i + 1));
    return days.filter(d => d.getMonth() === month && d >= new Date(new Date().setHours(0,0,0,0)));
  }, []);

  const timeSlots = useMemo(() => {
    if (!selectedDate) return [];
    // Hector's Hours: 10 AM - 7 PM
    // Generate slots every 30 mins
    const slots = [];
    for (let hour = 10; hour < 19; hour++) {
      slots.push(`${hour % 12 || 12}:00 ${hour >= 12 ? 'PM' : 'AM'}`);
      slots.push(`${hour % 12 || 12}:30 ${hour >= 12 ? 'PM' : 'AM'}`);
    }
    // Simulate some slots being "taken" by Hector
    const seed = selectedDate.getDate();
    return slots.filter((_, i) => (i + seed) % 3 !== 0); 
  }, [selectedDate]);

  const isClosed = (date: Date) => {
    const day = date.getDay();
    return day === 0 || day === 1; // Sun/Mon closed
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-2xl bg-stone-900 border border-stone-800 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 text-stone-500 hover:text-white transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        <div className="p-8 md:p-12">
          {step === 'date' && (
            <div>
              <header className="mb-8">
                <span className="text-yellow-500 font-bold tracking-widest uppercase text-xs">Step 1 of 2</span>
                <h2 className="text-3xl font-bold mt-1">Select a Date & Time</h2>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Calendar View */}
                <div className="bg-stone-950 p-6 rounded-3xl border border-stone-800">
                  <div className="flex justify-between items-center mb-4 px-2">
                    <span className="font-bold text-stone-300">
                      {new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(new Date())}
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-2 text-center text-[10px] text-stone-600 font-bold uppercase tracking-tighter mb-2">
                    {['S','M','T','W','T','F','S'].map((d, i) => <div key={i}>{d}</div>)}
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {/* Padding for first day */}
                    {Array.from({ length: new Date(new Date().getFullYear(), new Date().getMonth(), 1).getDay() }).map((_, i) => <div key={i}></div>)}
                    {daysInMonth.map((date) => {
                      const closed = isClosed(date);
                      const isSelected = selectedDate?.toDateString() === date.toDateString();
                      return (
                        <button
                          key={date.toISOString()}
                          disabled={closed}
                          onClick={() => { setSelectedDate(date); setSelectedTime(null); }}
                          className={`
                            h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-all
                            ${closed ? 'text-stone-800 cursor-not-allowed' : 'hover:bg-yellow-500 hover:text-stone-950'}
                            ${isSelected ? 'bg-yellow-500 text-stone-950 scale-110 shadow-lg shadow-yellow-500/20' : 'text-stone-300 bg-stone-900'}
                          `}
                        >
                          {date.getDate()}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="flex flex-col h-full">
                  <h3 className="text-sm font-bold text-stone-500 uppercase tracking-widest mb-4">Available Slots</h3>
                  {!selectedDate ? (
                    <div className="flex-1 flex items-center justify-center border border-dashed border-stone-800 rounded-3xl text-stone-600 text-sm text-center p-8">
                      Please pick a date to see availability
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                      {timeSlots.map(time => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`
                            py-3 px-4 rounded-xl text-xs font-bold transition-all border
                            ${selectedTime === time ? 'bg-yellow-500 border-yellow-500 text-stone-950 shadow-lg' : 'bg-stone-800 border-stone-700 text-stone-400 hover:border-yellow-500/50'}
                          `}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8">
                <button
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => setStep('details')}
                  className="w-full bg-stone-100 text-stone-950 font-bold py-4 rounded-2xl hover:bg-white disabled:bg-stone-800 disabled:text-stone-600 transition-all shadow-xl"
                >
                  Continue to Booking
                </button>
              </div>
            </div>
          )}

          {step === 'details' && (
            <div className="animate-in slide-in-from-right duration-300">
              <header className="mb-8">
                <button onClick={() => setStep('date')} className="text-yellow-500 font-bold text-sm mb-4 flex items-center gap-2 hover:translate-x-[-4px] transition-transform">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                  Back to Calendar
                </button>
                <h2 className="text-3xl font-bold">Client Details</h2>
                <p className="text-stone-500 mt-2">Appointment on {selectedDate?.toLocaleDateString()} at {selectedTime}</p>
              </header>

              <form onSubmit={handleBooking} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Full Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-6 py-4 text-stone-100 focus:outline-none focus:border-yellow-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Phone Number</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="(555) 000-0000"
                    className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-6 py-4 text-stone-100 focus:outline-none focus:border-yellow-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Select Service</label>
                  <select
                    value={formData.serviceId}
                    onChange={(e) => setFormData({...formData, serviceId: e.target.value})}
                    className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-6 py-4 text-stone-100 focus:outline-none focus:border-yellow-500 appearance-none transition-colors"
                  >
                    {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name} - {s.price}</option>)}
                  </select>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-yellow-500 text-stone-950 font-bold py-5 rounded-2xl hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/10 active:scale-95"
                  >
                    Confirm Appointment
                  </button>
                  <p className="text-center text-[10px] text-stone-600 mt-4 uppercase tracking-[0.2em]">
                    You will receive a confirmation text shortly
                  </p>
                </div>
              </form>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-12 animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <svg className="w-12 h-12 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h2 className="text-4xl font-bold mb-4">See you soon!</h2>
              <p className="text-stone-400 max-w-sm mx-auto mb-10 serif italic">
                "Blessings on your upcoming cut. Hector is ready for you on {selectedDate?.toLocaleDateString()} at {selectedTime}."
              </p>
              <button
                onClick={onClose}
                className="bg-stone-100 text-stone-950 font-bold px-12 py-4 rounded-2xl hover:bg-white transition-all shadow-xl"
              >
                Back to Site
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingWidget;
