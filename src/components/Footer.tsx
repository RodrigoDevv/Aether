import { ArrowRight, Instagram, Linkedin, Twitter } from 'lucide-react';
import { toast } from '../lib/toast';

export default function Footer() {
  return (
    <footer className="bg-[#040C14] pt-32 pb-12 px-6 lg:px-12 border-t border-aether-white/10 relative overflow-hidden">
      {/* Decorative Lines */}
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-aether-white/5 to-transparent"></div>
      
      <div className="max-w-screen-3xl mx-auto relative z-10">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-32">
          
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-aether-gold uppercase tracking-[0.4em] text-[10px] font-semibold mb-6">Stay Informed</p>
              <h3 className="font-serif text-3xl md:text-4xl text-aether-white mb-8">
                Join the Private List
              </h3>
              <form onSubmit={(e) => { e.preventDefault(); toast('Subscribed', 'Welcome to the Aether Private List.'); }} className="flex items-center border-b border-aether-white/20 pb-4 max-w-md group focus-within:border-aether-gold transition-colors">
                 <input type="email" required placeholder="Enter your email address" className="bg-transparent text-sm w-full focus:outline-none text-aether-white placeholder:text-aether-sand/30" />
                 <button type="submit" className="text-aether-sand/50 group-focus-within:text-aether-gold transition-colors">
                   <ArrowRight className="w-5 h-5" />
                 </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-8">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-semibold text-aether-sand/50 mb-8">Navigation</h4>
            <ul className="space-y-4 font-serif text-lg text-aether-white">
              <li><a href="#" className="hover:text-aether-gold transition-colors inline-block hover:translate-x-2 transform duration-300">Destinations</a></li>
              <li><a href="#" className="hover:text-aether-gold transition-colors inline-block hover:translate-x-2 transform duration-300">Experiences</a></li>
              <li><a href="#" className="hover:text-aether-gold transition-colors inline-block hover:translate-x-2 transform duration-300">The Portfolio</a></li>
              <li><a href="#" className="hover:text-aether-gold transition-colors inline-block hover:translate-x-2 transform duration-300">About Us</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-semibold text-aether-sand/50 mb-8">Contact</h4>
            <ul className="space-y-4 text-sm text-aether-sand/80">
              <li>concierge@aethertravels.com</li>
              <li>+1 (800) 555-0199</li>
              <li className="pt-4">
                444 Luxury Ave,<br/>
                New York, NY 10022
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1 flex lg:flex-col gap-6 lg:items-end lg:justify-start">
             <a href="#" className="text-aether-white hover:text-aether-gold transition-colors"><Instagram className="w-5 h-5" /></a>
             <a href="#" className="text-aether-white hover:text-aether-gold transition-colors"><Linkedin className="w-5 h-5" /></a>
             <a href="#" className="text-aether-white hover:text-aether-gold transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Massive Logo Bottom */}
        <div className="w-full text-center border-t border-aether-white/10 pt-16 mb-12">
           <h2 className="font-serif text-[15vw] leading-none text-transparent bg-clip-text bg-gradient-to-b from-aether-white/20 to-[#040C14] text-center select-none uppercase tracking-tight">
             Aether
           </h2>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col xl:flex-row justify-between items-center text-[9px] uppercase tracking-[0.2em] text-aether-sand/30 gap-6">
          <p>&copy; {new Date().getFullYear()} Aether Travels. All Rights Reserved.</p>
          <p className="font-serif italic tracking-wide normal-case text-xs text-aether-sand/60">by Rodrigo</p>
          <div className="flex gap-8 mt-4 md:mt-0 xl:mt-0">
            <a href="#" className="hover:text-aether-sand/80 transition-colors">Privacy</a>
            <a href="#" className="hover:text-aether-sand/80 transition-colors">Terms</a>
            <a href="#" className="hover:text-aether-sand/80 transition-colors">Press</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
