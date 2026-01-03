
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Note: App.tsx handles the overlay state, but we could pass a prop down. 
  // For simplicity in this structure, we'll let App.tsx handle the triggers 
  // or use a custom event if needed. To keep it clean, let's assume this component
  // is controlled or simply triggers the scroll to top where the hero button is,
  // or we can add a simple window event trigger.
  const triggerBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking'));
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-stone-950/90 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center text-stone-950 font-black text-xl">H</div>
          <span className="text-xl font-bold tracking-tighter uppercase hidden sm:block">Hector The Barber</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
          <a href="#about" className="hover:text-yellow-500 transition-colors text-stone-400 hover:text-white">The Bus</a>
          <a href="#services" className="hover:text-yellow-500 transition-colors text-stone-400 hover:text-white">Services</a>
          <a href="#reviews" className="hover:text-yellow-500 transition-colors text-stone-400 hover:text-white">Reviews</a>
          <a href="#location" className="hover:text-yellow-500 transition-colors text-stone-400 hover:text-white">Location</a>
        </div>

        <button 
          onClick={() => window.dispatchEvent(new CustomEvent('open-booking'))}
          className="bg-yellow-500 text-stone-950 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-yellow-400 transition-all shadow-lg hover:shadow-yellow-500/30"
        >
          Book Now
        </button>
      </div>
    </nav>
  );
};

export default Header;
