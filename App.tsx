
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AIGroomingAdvisor from './components/AIGroomingAdvisor';
import BookingWidget from './components/BookingWidget';
import { SERVICES, REVIEWS, GALLERY, BUSINESS_INFO } from './constants';

interface AppProps {
  initialBookingState: boolean;
  onBookingStateChange: (state: boolean) => void;
}

const App: React.FC<AppProps> = ({ initialBookingState, onBookingStateChange }) => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=2000" 
            alt="Hector The Barber - The Iconic Barber Bus Interior" 
            className="w-full h-full object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-transparent to-stone-950"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="text-yellow-500 font-bold tracking-[0.3em] uppercase text-sm mb-6 block animate-fade-in">Established Quality</span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-none tracking-tight">
            HECTOR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">THE BARBER</span>
          </h1>
          <p className="text-xl md:text-2xl text-stone-400 max-w-2xl mx-auto mb-12 serif italic">
            "More than just a cut, it's a blessing on wheels."
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => onBookingStateChange(true)}
              className="bg-yellow-500 text-stone-950 text-lg font-bold px-10 py-5 rounded-full hover:bg-yellow-400 transition-all shadow-2xl hover:scale-105 active:scale-95"
            >
              Book an Appointment
            </button>
            <a 
              href="#services" 
              className="bg-stone-800 text-stone-100 border border-stone-700 text-lg font-bold px-10 py-5 rounded-full hover:bg-stone-700 transition-all shadow-xl"
            >
              Explore Services
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
        </div>
      </section>

      {/* Unique Selling Point - The Bus */}
      <section id="about" className="py-24 bg-stone-950">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-yellow-500/20 rounded-3xl blur-2xl group-hover:bg-yellow-500/30 transition-all duration-500"></div>
              <img 
                src="https://uscannenberg-uscannenberg-prod.web.arc-cdn.net/resizer/v2/NCXJTN6DTNGYHLO6ONUQU7UOQU.jpg?smart=true&auth=9c3edcd43f8f3a6597b0acaf647763b9f4e781709d8393915b2c5d326d20f8f8&width=1600&height=899" 
                alt="Hector's Iconic Yellow School Bus" 
                className="relative rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full object-cover h-[500px]"
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-stone-900/90 backdrop-blur rounded-xl border border-stone-700 shadow-lg translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl font-bold text-yellow-500 mb-2 uppercase tracking-wide">The Barber Bus</h3>
                <p className="text-stone-300">Parked outside Trader Joe's at University Village. A one-of-a-kind mobile studio.</p>
              </div>
            </div>
            
            <div className="flex flex-col justify-center">
              <span className="text-yellow-500 font-bold tracking-widest uppercase text-sm mb-4">The Experience</span>
              <h2 className="text-5xl font-bold mb-8 leading-tight">Authentic Barbering in a Modern Hub</h2>
              <p className="text-stone-400 text-lg mb-8 leading-relaxed">
                For over a decade, Hector has been the cornerstone of the USC grooming community. What started as a traditional shop evolved into the iconic <span className="text-yellow-500 font-semibold italic">Yellow Barber Bus</span>. 
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="p-6 bg-stone-900 rounded-2xl border border-stone-800">
                  <div className="text-3xl font-bold text-yellow-500 mb-2">4.7</div>
                  <div className="text-stone-500 text-sm uppercase tracking-tighter">Star Rating</div>
                </div>
                <div className="p-6 bg-stone-900 rounded-2xl border border-stone-800">
                  <div className="text-3xl font-bold text-yellow-500 mb-2">350+</div>
                  <div className="text-stone-500 text-sm uppercase tracking-tighter">Happy Clients</div>
                </div>
              </div>
              <button 
                onClick={() => onBookingStateChange(true)}
                className="mt-12 bg-yellow-500 text-stone-950 px-10 py-5 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all shadow-xl w-fit"
              >
                Start My Blessing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-stone-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-yellow-500 font-bold tracking-widest uppercase text-sm mb-4 block">Master Craft</span>
            <h2 className="text-5xl font-bold">Services & Pricing</h2>
            <p className="text-stone-500 mt-4 serif italic">Premium results at a student-friendly price point.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="p-8 bg-stone-950 rounded-3xl border border-stone-800 hover:border-yellow-500/50 transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-stone-100 group-hover:text-yellow-500 transition-colors">{service.name}</h3>
                  <span className="text-2xl font-black text-stone-600">{service.price}</span>
                </div>
                <p className="text-stone-500 mb-8 leading-relaxed">{service.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-stone-600 uppercase tracking-widest">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    {service.duration}
                  </div>
                  <button 
                    onClick={() => onBookingStateChange(true)}
                    className="text-xs font-bold text-yellow-500 uppercase tracking-widest border-b border-yellow-500/30 pb-1 hover:border-yellow-500 transition-all"
                  >
                    Select
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <AIGroomingAdvisor />

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-stone-950 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <span className="text-yellow-500 font-bold tracking-widest uppercase text-sm mb-4 block">Testimonials</span>
              <h2 className="text-5xl font-bold">Word on the Street</h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">4.7 / 5.0</div>
                <div className="text-stone-500 text-sm">Based on 353 Google Reviews</div>
              </div>
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="p-10 bg-stone-900 rounded-3xl border border-stone-800 flex flex-col justify-between">
                <div>
                  <p className="text-stone-300 italic mb-8 leading-relaxed text-lg">"{review.text}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-stone-800 rounded-full flex items-center justify-center font-bold text-stone-500">{review.author[0]}</div>
                  <div>
                    <h4 className="font-bold">{review.author}</h4>
                    <p className="text-xs text-stone-500 uppercase tracking-widest">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-stone-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold">The Gallery</h2>
            <p className="text-stone-500 mt-4 uppercase tracking-[0.2em] text-sm">Visuals of Excellence</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-8">
            {GALLERY.map((img, idx) => (
              <div key={idx} className="aspect-square overflow-hidden rounded-2xl group cursor-pointer border border-stone-800 shadow-xl">
                <img 
                  src={img.url} 
                  alt={img.alt} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Location Section */}
      <section id="location" className="py-24 bg-stone-950">
        <div className="container mx-auto px-6">
          <div className="bg-stone-900 rounded-[3rem] overflow-hidden border border-stone-800 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 lg:p-20">
                <span className="text-yellow-500 font-bold tracking-widest uppercase text-sm mb-6 block">Visit Us</span>
                <h2 className="text-5xl font-bold mb-10">Where to find <br /> the Bus</h2>
                
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-stone-800 rounded-xl flex items-center justify-center text-yellow-500">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 italic">Location</h4>
                      <p className="text-stone-500 leading-relaxed">{BUSINESS_INFO.address}</p>
                      <p className="text-stone-600 text-sm mt-1 italic">(Parked near Target & Trader Joe's)</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-stone-800 rounded-xl flex items-center justify-center text-yellow-500">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 italic">Contact</h4>
                      <p className="text-stone-500">{BUSINESS_INFO.phone}</p>
                      <p className="text-stone-600 text-sm mt-1 uppercase tracking-widest font-bold">Appointment Recommended</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-stone-800 rounded-xl flex items-center justify-center text-yellow-500">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 italic">Operating Hours</h4>
                      <p className="text-stone-500">Tue - Sat: {BUSINESS_INFO.hours.tue_sat}</p>
                      <p className="text-stone-500">Sun - Mon: {BUSINESS_INFO.hours.sun_mon}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                  <a 
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS_INFO.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-yellow-500 font-bold border-b-2 border-yellow-500/30 pb-2 hover:border-yellow-500 transition-all uppercase tracking-widest text-sm"
                  >
                    Get Directions
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </a>
                </div>
              </div>
              <div className="h-full min-h-[400px] bg-stone-800">
                 {/* Simulated Map Embed */}
                 <div className="w-full h-full relative">
                   <div className="absolute inset-0 bg-stone-800 flex items-center justify-center overflow-hidden">
                     <img 
                       src="https://images.unsplash.com/photo-1542737579-ba0a385f3b84?auto=format&fit=crop&q=80&w=1200" 
                       alt="Los Angeles Streetscape" 
                       className="w-full h-full object-cover opacity-50 grayscale"
                     />
                     <div className="absolute inset-0 bg-stone-900/60 flex flex-col items-center justify-center p-8 text-center">
                        <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-stone-950 mb-4 animate-pulse shadow-2xl">
                          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Parked at Hoover St.</h3>
                        <p className="text-stone-400">Right across from the Fire Station by USC.</p>
                        <a 
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 bg-stone-100 text-stone-950 px-8 py-3 rounded-full font-bold hover:bg-white transition-all shadow-lg"
                        >
                          View Live Map
                        </a>
                     </div>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-stone-950 border-t border-stone-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center text-stone-950 font-black text-2xl">H</div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">Hector The Barber</h3>
              </div>
              <p className="text-stone-600 max-w-xs serif italic">Quality craftsmanship served daily from the most iconic bus in LA.</p>
            </div>
            
            <div className="flex gap-12 text-sm font-bold uppercase tracking-widest text-stone-500">
              <div className="flex flex-col gap-4">
                <a href="#" className="hover:text-yellow-500 transition-colors">Instagram</a>
                <a href="#" className="hover:text-yellow-500 transition-colors">TikTok</a>
                <a href="#" className="hover:text-yellow-500 transition-colors">Yelp</a>
              </div>
              <div className="flex flex-col gap-4">
                <a href="#about" className="hover:text-yellow-500 transition-colors">The Story</a>
                <a href="#services" className="hover:text-yellow-500 transition-colors">Pricing</a>
                <a href="#location" className="hover:text-yellow-500 transition-colors">Booking</a>
              </div>
            </div>

            <div className="text-center md:text-right">
              <button 
                onClick={() => onBookingStateChange(true)}
                className="text-3xl md:text-4xl font-black text-stone-100 hover:text-yellow-500 transition-colors block mb-2"
              >
                Book Online
              </button>
              <p className="text-stone-600 text-xs uppercase tracking-[0.3em]">Direct Calendar Sync</p>
            </div>
          </div>
          
          <div className="mt-20 pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-6 text-stone-700 text-xs uppercase tracking-widest">
            <p>© {new Date().getFullYear()} Hector The Barber. All rights reserved.</p>
            <div className="flex gap-8">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Persistent CTA Mobile */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden">
        <button 
          onClick={() => onBookingStateChange(true)}
          className="w-full flex items-center justify-center gap-3 bg-yellow-500 text-stone-950 p-5 rounded-2xl font-bold shadow-2xl active:scale-95 transition-transform"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"></path></svg>
          BOOK APPOINTMENT
        </button>
      </div>

      {/* Booking Overlay */}
      <BookingWidget isOpen={initialBookingState} onClose={() => onBookingStateChange(false)} />
    </div>
  );
};

export default App;
