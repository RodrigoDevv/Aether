import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { toast } from '../lib/toast';

export default function BookingSystem() {
  return (
    <section id="booking" className="py-24 lg:py-32 bg-[#07121d] relative border-t border-aether-white/5">
      <div className="px-6 lg:px-12 max-w-screen-3xl mx-auto relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-0 h-auto lg:h-[800px] border border-aether-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
          
          {/* Left: Cinematic Form Image */}
          <div className="w-full lg:w-5/12 relative overflow-hidden hidden lg:block">
            <img 
              src="/../imgs/Hoteel.jpg"
              alt="Concierge Desk"
              className="absolute inset-0 w-full h-full object-cover scale-[1.02]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-aether-navy via-aether-navy/40 to-aether-navy/20 mix-blend-overlay"></div>
            <div className="absolute inset-0 p-16 flex flex-col justify-end">
               <div className="mb-8 w-12 h-px bg-aether-gold"></div>
               <h3 className="font-serif text-4xl text-aether-white leading-tight drop-shadow-xl mb-4">
                 Your Masterpiece <br/> Awaits
               </h3>
               <p className="text-aether-sand/80 text-sm max-w-xs leading-relaxed">
                 Consult with our senior travel designers to draft an itinerary bounded only by imagination. 
               </p>
            </div>
          </div>

          {/* Right: The Concierge Intake */}
          <div className="w-full lg:w-7/12 bg-aether-navy p-8 sm:p-12 lg:p-20 flex flex-col justify-center relative">
            <div className="absolute top-0 right-12 w-24 h-px bg-aether-gold"></div>
            
            <div className="mb-12">
              <p className="text-aether-gold uppercase tracking-[0.4em] text-[10px] font-semibold mb-4">Private Consultation</p>
              <h2 className="font-serif text-4xl md:text-5xl text-aether-white leading-tight">
                Submit a <span className="italic text-aether-sand font-light">Request</span>
              </h2>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); toast('Consultation Requested', 'Our senior designers will contact you shortly.'); }} className="space-y-10 max-w-2xl">
              {/* Minimalist Floating Label Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative group/input">
                  <input type="text" id="name" required className="block w-full bg-transparent border-0 border-b border-aether-white/20 py-2 pt-4 px-0 text-aether-white text-base focus:ring-0 focus:border-aether-gold transition-colors peer appearance-none placeholder-transparent" placeholder="Name" />
                  <label htmlFor="name" className="absolute top-0 left-0 text-[10px] uppercase tracking-widest text-aether-sand/50 transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-aether-gold">Full Name</label>
                </div>
                <div className="relative group/input">
                  <input type="email" id="email" required className="block w-full bg-transparent border-0 border-b border-aether-white/20 py-2 pt-4 px-0 text-aether-white text-base focus:ring-0 focus:border-aether-gold transition-colors peer appearance-none placeholder-transparent" placeholder="Email" />
                  <label htmlFor="email" className="absolute top-0 left-0 text-[10px] uppercase tracking-widest text-aether-sand/50 transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-aether-gold">Email Address</label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative group/input">
                  <input type="text" id="destination" required className="block w-full bg-transparent border-0 border-b border-aether-white/20 py-2 pt-4 px-0 text-aether-white text-base focus:ring-0 focus:border-aether-gold transition-colors peer appearance-none placeholder-transparent" placeholder="Destination" />
                  <label htmlFor="destination" className="absolute top-0 left-0 text-[10px] uppercase tracking-widest text-aether-sand/50 transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-aether-gold">Desired Location</label>
                </div>
                <div className="relative group/input">
                   <select id="budget" defaultValue="" className="block w-full bg-transparent border-0 border-b border-aether-white/20 py-2 pt-4 px-0 text-aether-white text-base focus:ring-0 focus:border-aether-gold transition-colors peer appearance-none cursor-pointer">
                     <option value="" disabled className="text-aether-sand/30 bg-aether-navy"></option>
                     <option value="10k" className="bg-aether-navy">$10,000 - $25,000</option>
                     <option value="25k" className="bg-aether-navy">$25,000 - $50,000</option>
                     <option value="50k+" className="bg-aether-navy">$50,000+</option>
                   </select>
                   <label htmlFor="budget" className="absolute top-0 left-0 text-[10px] uppercase tracking-widest text-aether-sand/50 transition-all duration-300 peer-focus:text-aether-gold">Investment Portfolio</label>
                   <div className="pointer-events-none absolute bottom-3 right-0 flex items-center px-2 text-aether-sand/40">
                     <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                   </div>
                </div>
              </div>

              <div className="relative group/input pt-4">
                <textarea id="notes" rows={1} className="block w-full bg-transparent border-0 border-b border-aether-white/20 py-2 pt-4 px-0 text-aether-white text-base focus:ring-0 focus:border-aether-gold transition-colors peer appearance-none placeholder-transparent resize-none min-h-[40px]" placeholder="Vision"></textarea>
                <label htmlFor="notes" className="absolute top-0 left-0 text-[10px] uppercase tracking-widest text-aether-sand/50 transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-aether-gold">Your Vision (Optional)</label>
              </div>

              <div className="pt-8">
                <button type="submit" className="bg-aether-white hover:bg-aether-gold text-aether-navy px-12 py-5 rounded-sm uppercase tracking-[0.2em] text-xs font-bold transition-all duration-500 overflow-hidden relative group/btn inline-flex items-center gap-4">
                  <span className="relative z-10 transition-colors duration-300">Submit Request</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  <div className="absolute inset-0 h-full w-0 bg-aether-gold transition-all duration-500 ease-out group-hover/btn:w-full z-0"></div>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
