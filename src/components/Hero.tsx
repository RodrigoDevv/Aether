import { motion, useScroll, useTransform } from 'motion/react';
import { Search } from 'lucide-react';
import { toast } from '../lib/toast';
import { useAppContext } from '../lib/context';

export default function Hero() {
  const { setModal } = useAppContext();
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityText = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col overflow-hidden bg-aether-navy">
      
      {/* Background Cinematic Visual */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
          src="/../imgs/background.png" 
          alt="Sunset luxury resort"
          className="w-full h-full object-cover origin-bottom" 
          referrerPolicy="no-referrer"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
        />
        
        {/* Gradients to blend text optimally */}
        <div className="absolute inset-0 bg-gradient-to-b from-aether-navy/70 via-aether-navy/20 to-aether-navy/90"></div>
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(11,28,44,0.6)_100%)]"></div>
      </div>

      {/* Main Center Typography */}
      <motion.div style={{ y: yText, opacity: opacityText }} className="relative z-10 w-full flex-1 flex flex-col items-center justify-center px-6 max-w-7xl mx-auto pt-24 pb-12 md:pt-0 md:pb-0 md:-mt-24">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, delay: 0.2 }}
           className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8"
        >
          <div className="h-px w-8 sm:w-12 lg:w-32 bg-gradient-to-r from-transparent to-aether-gold/60"></div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-aether-gold uppercase tracking-[0.2em] sm:tracking-[0.3em] lg:tracking-[0.4em] text-[8px] sm:text-[10px] md:text-xs font-semibold whitespace-nowrap text-center">Private Tailored Journeys</span>
            <span className="font-serif italic text-aether-sand/60 text-[10px] md:text-xs tracking-wider">by Rodrigo</span>
          </div>
          <div className="h-px w-8 sm:w-12 lg:w-32 bg-gradient-to-l from-transparent to-aether-gold/60"></div>
        </motion.div>

        <div className="relative text-center w-full max-w-[90vw] md:max-w-none">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[15vw] sm:text-[11vw] lg:text-[130px] leading-[0.85] sm:leading-[0.9] text-aether-white uppercase tracking-widest drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              Travel <br className="sm:hidden" /> Beyond
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
              className="font-serif italic text-[12vw] sm:text-[8vw] lg:text-[110px] leading-none text-aether-sand font-light drop-shadow-[0_0_40px_rgba(201,169,110,0.6)] absolute -bottom-[10vw] sm:-bottom-[3vw] lg:-bottom-20 right-0 lg:right-20"
            >
              Imagination
            </motion.h2>
        </div>
      </motion.div>

      {/* Floating Elements (Top Right & Left) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1 }}
        className="absolute top-32 left-12 hidden xl:flex flex-col gap-2 z-20 mix-blend-screen"
      >
        <span className="text-aether-sand/60 uppercase tracking-[0.3em] text-[8px] font-bold">Coordinates</span>
        <span className="text-aether-sand/90 font-mono text-xs shadow-black drop-shadow-md">4.1755° N, 73.5093° E</span>
        <div className="w-8 h-px bg-aether-gold/50 mt-1"></div>
      </motion.div>

      {/* The Architectural Booking Bar */}
      <motion.div 
        initial={{ y: 200 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
        className="w-full relative z-30 mt-auto md:absolute md:bottom-0 md:left-0"
      >
        <div className="bg-[#07121d]/50 backdrop-blur-3xl border-t border-aether-white/10 w-full relative group/bar shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
           {/* Animated glowing edge */}
           <div className="absolute top-0 left-0 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-aether-gold to-transparent animate-[shine_4s_ease-in-out_infinite]"></div>

           <div className="w-full flex justify-between items-center px-6 py-3 border-b border-aether-white/5 md:hidden">
              <span className="text-[10px] uppercase tracking-widest text-aether-gold">Find Your Escape</span>
           </div>

           <div className="max-w-screen-3xl mx-auto flex flex-col sm:grid sm:grid-cols-2 md:flex md:flex-row items-stretch">
              
              {/* Destination */}
              <div onClick={() => setModal('search')} className="col-span-2 md:flex-1 py-4 md:py-6 xl:py-8 px-6 md:px-8 xl:px-12 border-b border-aether-white/5 md:border-b-0 md:border-r hover:bg-aether-white/5 transition-colors cursor-pointer group flex flex-col justify-center">
                 <div className="flex items-center gap-3 mb-1 sm:mb-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-aether-gold hidden sm:inline-block">01</span>
                    <span className="text-[10px] sm:text-[9px] uppercase tracking-widest text-aether-sand">Destination</span>
                 </div>
                 <p className="text-aether-white text-lg lg:text-xl font-serif">Where to?</p>
              </div>
              
              {/* Dates */}
              <div onClick={() => setModal('search')} className="col-span-1 md:flex-1 py-4 md:py-6 xl:py-8 px-6 md:px-8 xl:px-12 border-b border-aether-white/5 sm:border-r md:border-b-0 hover:bg-aether-white/5 transition-colors cursor-pointer group flex flex-col justify-center">
                 <div className="flex items-center gap-3 mb-1 sm:mb-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-aether-gold hidden sm:inline-block">02</span>
                    <span className="text-[10px] sm:text-[9px] uppercase tracking-widest text-aether-sand">Dates</span>
                 </div>
                 <p className="text-aether-white text-lg lg:text-xl font-serif">When?</p>
              </div>

              {/* Travelers */}
              <div onClick={() => setModal('search')} className="col-span-1 md:flex-1 py-4 md:py-6 xl:py-8 px-6 md:px-8 xl:px-12 border-b border-aether-white/5 md:border-b-0 md:border-r hover:bg-aether-white/5 transition-colors cursor-pointer group flex flex-col justify-center">
                 <div className="flex items-center gap-3 mb-1 sm:mb-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-aether-gold hidden sm:inline-block">03</span>
                    <span className="text-[10px] sm:text-[9px] uppercase tracking-widest text-aether-sand">Travelers</span>
                 </div>
                 <p className="text-aether-white text-lg lg:text-xl font-serif">Add guests</p>
              </div>

              {/* Action Button */}
              <button onClick={() => setModal('search')} className="col-span-2 md:col-span-1 bg-aether-gold text-aether-navy px-8 lg:px-16 xl:px-24 py-6 md:py-0 flex items-center justify-center hover:bg-aether-white transition-colors duration-500 overflow-hidden relative group/btn w-full md:w-auto h-full min-h-[4rem]">
                 <div className="relative z-10 flex items-center gap-3">
                   <Search className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                   <span className="uppercase tracking-[0.2em] text-[10px] xl:text-xs font-bold">Search</span>
                 </div>
                 <div className="absolute inset-x-0 bottom-0 h-0 bg-[#07121d]/10 transition-all duration-300 group-hover/btn:h-full"></div>
              </button>
           </div>
        </div>
      </motion.div>

    </section>
  );
}

