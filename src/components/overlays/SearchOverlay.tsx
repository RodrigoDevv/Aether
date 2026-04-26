import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search as SearchIcon, MapPin, Calendar, Users } from 'lucide-react';
import { useAppContext } from '../../lib/context';
import { toast } from '../../lib/toast';

export default function SearchOverlay() {
  const { modal, setModal } = useAppContext();

  if (modal !== 'search') return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setModal('none');
    toast('Searching Portfolio', 'Compiling exclusive availability for your criteria...');
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-aether-navy/95 backdrop-blur-xl flex flex-col pt-20 px-6 sm:px-12"
      >
        <div className="absolute top-8 right-8 z-[110]">
          <button 
            onClick={() => setModal('none')}
            className="text-aether-white hover:text-aether-gold transition-colors p-2"
          >
            <X className="w-8 h-8" strokeWidth={1} />
          </button>
        </div>

        <div className="max-w-5xl mx-auto w-full mt-12 md:mt-24">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
             <h2 className="font-serif text-3xl md:text-5xl lg:text-7xl text-aether-white mb-12 hidden md:block">
               Find Your Escape
             </h2>

             <form onSubmit={handleSearch} className="flex flex-col gap-8">
               {/* Destination Input */}
               <div className="relative border-b border-aether-white/20 pb-4 focus-within:border-aether-gold transition-colors group">
                 <div className="flex items-center gap-4">
                   <MapPin className="text-aether-sand/50 group-focus-within:text-aether-gold transition-colors w-6 h-6 md:w-8 md:h-8" />
                   <input 
                     type="text" 
                     placeholder="Where do you want to go?" 
                     className="bg-transparent text-xl md:text-3xl text-aether-white w-full focus:outline-none placeholder:text-aether-sand/30 font-serif"
                     autoFocus
                   />
                 </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {/* Dates Input */}
                 <div className="relative border-b border-aether-white/20 pb-4 focus-within:border-aether-gold transition-colors group">
                   <div className="flex items-center gap-4">
                     <Calendar className="text-aether-sand/50 group-focus-within:text-aether-gold transition-colors w-5 h-5 md:w-6 md:h-6" />
                     <input 
                       type="text" 
                       placeholder="Dates (e.g., Oct 15 - Oct 25)" 
                       className="bg-transparent text-lg md:text-xl text-aether-white w-full focus:outline-none placeholder:text-aether-sand/30"
                     />
                   </div>
                 </div>

                 {/* Travelers Input */}
                 <div className="relative border-b border-aether-white/20 pb-4 focus-within:border-aether-gold transition-colors group">
                   <div className="flex items-center gap-4">
                     <Users className="text-aether-sand/50 group-focus-within:text-aether-gold transition-colors w-5 h-5 md:w-6 md:h-6" />
                     <input 
                       type="text" 
                       placeholder="Guests" 
                       className="bg-transparent text-lg md:text-xl text-aether-white w-full focus:outline-none placeholder:text-aether-sand/30"
                     />
                   </div>
                 </div>
               </div>

               <div className="mt-8 flex justify-end">
                  <button type="submit" className="bg-aether-gold text-aether-navy px-12 py-5 rounded-sm uppercase tracking-[0.2em] text-xs font-bold transition-all duration-500 hover:bg-aether-white flex items-center gap-3">
                    <SearchIcon className="w-4 h-4" />
                    Begin Search
                  </button>
               </div>
             </form>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
