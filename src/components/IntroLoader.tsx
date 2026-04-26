import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export default function IntroLoader({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Sequence timing for the perfect cinematic intro
    const t1 = setTimeout(() => setStage(1), 500); // Title reveal
    const t2 = setTimeout(() => setStage(2), 1600); // By Rodrigo reveal
    const t3 = setTimeout(() => {
      setStage(3); // Exit animation
      setTimeout(onComplete, 1600); // Ensure complete unmount
    }, 4200); 

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage < 3 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(20px)', scale: 1.05 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[1000] bg-[#040C14] flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          
          <div className="relative flex flex-col items-center justify-center z-10 w-full">
            {/* The Logo Text Reveal */}
            <div className="overflow-hidden mb-6 flex flex-col items-center">
              <motion.h1
                initial={{ y: "100%", opacity: 0, rotate: 2 }}
                animate={stage >= 1 ? { y: "0%", opacity: 1, rotate: 0 } : { y: "100%", opacity: 0, rotate: 2 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-5xl sm:text-7xl md:text-[100px] tracking-[0.2em] uppercase text-aether-white leading-none"
              >
                Aether
              </motion.h1>
            </div>

            <div className="flex flex-col items-center gap-4">
              {/* Subtitle */}
              <motion.div
                initial={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
                animate={stage >= 1 ? { opacity: 1, filter: 'blur(0px)', y: 0 } : { opacity: 0, filter: 'blur(10px)', y: 10 }}
                transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
              >
                <p className="text-[9px] sm:text-[11px] uppercase tracking-[0.5em] text-aether-gold font-semibold pl-2">
                  Private Tailored Journeys
                </p>
              </motion.div>

              {/* Slogan */}
              <motion.div
                initial={{ opacity: 0, filter: 'blur(10px)' }}
                animate={stage >= 2 ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: 'blur(10px)' }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              >
                <p className="font-serif italic text-aether-sand/80 text-lg md:text-xl tracking-wider">
                  by Rodrigo
                </p>
              </motion.div>
            </div>
          </div>

          {/* Loading Progress Line */}
          <div className="absolute bottom-16 md:bottom-24 w-64 md:w-96 h-[1px] bg-aether-white/10 overflow-hidden">
             <motion.div 
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 3.8, ease: "easeInOut" }}
                className="w-full h-full bg-gradient-to-r from-transparent via-aether-gold to-transparent"
             />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
