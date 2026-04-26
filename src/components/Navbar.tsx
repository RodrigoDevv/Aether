import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Compass, Search, User } from 'lucide-react';
import { useAppContext } from '../lib/context';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { setModal } = useAppContext();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
          isScrolled ? 'bg-[#040C14]/90 backdrop-blur-xl border-b border-aether-white/5 py-4' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-screen-3xl mx-auto px-6 lg:px-12 xl:px-24 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-aether-white uppercase">
              Aether
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-12">
            {['Destinations', 'Experiences', 'Packages', 'The Registry'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-[10px] xl:text-[11px] uppercase tracking-[0.2em] relative group text-aether-sand/80 hover:text-aether-white transition-colors duration-500 font-semibold"
              >
                {item}
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-px bg-aether-gold transition-all duration-500 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-4 border-r border-aether-white/10 pr-8">
               <button onClick={() => setModal('search')} className="text-aether-sand/60 hover:text-aether-gold transition-colors duration-300">
                 <Search className="w-4 h-4" />
               </button>
               <button onClick={() => setModal('portal')} className="text-aether-sand/60 hover:text-aether-gold transition-colors duration-300">
                 <User className="w-4 h-4" />
               </button>
            </div>
            
            <button onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })} className="relative group overflow-hidden bg-transparent border border-aether-white/20 hover:border-aether-gold rounded-sm px-8 py-3 transition-colors duration-500">
              <span className="relative z-10 text-[10px] uppercase tracking-[0.2em] font-bold text-aether-white group-hover:text-aether-navy transition-colors duration-500">
                Reserve
              </span>
              <div className="absolute inset-x-0 bottom-0 h-0 bg-aether-gold transition-all duration-500 group-hover:h-full group-hover:top-0 z-0"></div>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-aether-sand hover:text-aether-gold transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6 relative z-50" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 bg-aether-navy/95 backdrop-blur-xl pt-32 px-6 lg:hidden flex flex-col items-center justify-center border-t border-aether-white/10"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(11,28,44,0.8)_100%)] pointer-events-none"></div>

            <div className="flex flex-col space-y-10 text-center relative z-10 w-full mb-12">
              {['Destinations', 'Experiences', 'Packages', 'The Registry'].map((item, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-4xl text-aether-white hover:text-aether-gold transition-colors tracking-wide"
                >
                  {item}
                </motion.a>
              ))}
            </div>

            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.5 }}
               className="w-full max-w-sm flex flex-col gap-4 relative z-10"
            >
               <button onClick={() => { setMobileMenuOpen(false); setModal('search'); }} className="border border-aether-white/20 text-aether-white px-6 py-4 rounded-sm uppercase tracking-[0.2em] text-[10px] font-bold w-full hover:border-aether-gold transition-colors">
                Search Portfolio
               </button>
               <button onClick={() => { setMobileMenuOpen(false); setModal('portal'); }} className="border border-aether-white/20 text-aether-white px-6 py-4 rounded-sm uppercase tracking-[0.2em] text-[10px] font-bold w-full hover:border-aether-gold transition-colors">
                Client Portal
              </button>
              <button onClick={() => { setMobileMenuOpen(false); document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }); }} className="bg-aether-gold text-aether-navy px-6 py-4 rounded-sm uppercase tracking-[0.2em] text-[10px] font-bold w-full">
                Reserve
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
