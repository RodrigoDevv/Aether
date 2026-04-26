import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, Check } from 'lucide-react';
import { useAppContext } from '../../lib/context';

export default function ItemDetailModal() {
  const { modal, setModal, detailData } = useAppContext();

  if (modal !== 'detail' || !detailData) return null;

  const handleReserve = () => {
    setModal('none');
    setTimeout(() => {
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex p-4 sm:p-8 md:p-12"
      >
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-aether-navy/95 backdrop-blur-xl" onClick={() => setModal('none')} />

        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative m-auto w-full max-w-6xl h-[90vh] bg-aether-navy flex flex-col lg:flex-row overflow-hidden shadow-2xl border border-aether-white/10 rounded-sm"
        >
          {/* Close Button */}
          <button 
            onClick={() => setModal('none')}
            className="absolute top-4 right-4 lg:top-8 lg:right-8 z-20 bg-aether-navy/50 backdrop-blur-md rounded-full text-aether-white/80 hover:text-aether-white hover:bg-aether-gold/20 hover:border-aether-gold/50 border border-transparent transition-all p-3"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Side: Large Image */}
          <div className="w-full lg:w-1/2 h-[40vh] lg:h-full relative shrink-0">
            <img 
              src={detailData.image} 
              alt={detailData.title}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-aether-navy via-transparent lg:bg-gradient-to-r lg:to-transparent lg:from-transparent lg:via-transparent lg:to-aether-navy/90 pointer-events-none"></div>
          </div>

          {/* Right Side: Content Scrollable */}
          <div className="w-full lg:w-1/2 h-[50vh] lg:h-full overflow-y-auto px-6 py-8 sm:px-12 sm:py-16 lg:py-24 custom-scrollbar bg-aether-navy">
             <div className="max-w-xl mx-auto flex flex-col h-full">
               
               {/* Headings */}
               <div className="mb-10 lg:mb-16">
                 {detailData.subtitle && (
                   <span className="inline-block text-[10px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-aether-gold mb-4 border border-aether-gold/30 px-3 py-1 rounded-sm">
                     {detailData.subtitle}
                   </span>
                 )}
                 <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-aether-white leading-[1.1]">
                   {detailData.title}
                 </h2>
               </div>

               {/* Description */}
               <div className="text-aether-sand/80 text-sm sm:text-base leading-relaxed mb-12 space-y-4">
                 {detailData.description.split('\n').map((paragraph, idx) => (
                   <p key={idx}>{paragraph}</p>
                 ))}
               </div>

               {/* Tags / Features */}
               {detailData.tags && detailData.tags.length > 0 && (
                 <div className="flex flex-wrap gap-2 mb-12">
                   {detailData.tags.map(tag => (
                     <span key={tag} className="text-[10px] uppercase tracking-widest text-aether-sand bg-aether-white/5 px-3 py-1.5 rounded-sm">
                       {tag}
                     </span>
                   ))}
                 </div>
               )}

               {detailData.features && detailData.features.length > 0 && (
                 <div className="mb-12">
                   <h3 className="text-xs uppercase tracking-[0.2em] text-aether-white mb-6 border-b border-aether-white/10 pb-4">Inclusions & Highlights</h3>
                   <ul className="space-y-4">
                     {detailData.features.map(feature => (
                       <li key={feature} className="flex gap-4 items-start">
                         <div className="mt-0.5 w-4 h-4 rounded-full bg-aether-gold/20 flex flex-col items-center justify-center border border-aether-gold/50 shrink-0">
                           <Check className="w-2.5 h-2.5 text-aether-gold" />
                         </div>
                         <span className="text-sm text-aether-sand/70">{feature}</span>
                       </li>
                     ))}
                   </ul>
                 </div>
               )}

               {/* Stats Row */}
               {detailData.stats && Object.keys(detailData.stats).length > 0 && (
                 <div className="grid grid-cols-2 gap-8 py-8 border-y border-aether-white/10 mb-12">
                   {Object.entries(detailData.stats).map(([label, value]) => (
                     <div key={label} className="flex flex-col gap-2">
                       <span className="text-[9px] uppercase tracking-widest text-aether-sand/50">{label}</span>
                       <span className="font-mono text-base md:text-lg text-aether-white">{value}</span>
                     </div>
                   ))}
                 </div>
               )}

               {/* Spacer to push button down if content is short */}
               <div className="flex-grow"></div>

               {/* Action Button */}
               <div className="pt-8">
                 <button 
                  onClick={handleReserve}
                  className="w-full bg-aether-white hover:bg-aether-gold text-aether-navy py-5 flex items-center justify-center gap-4 group/btn rounded-sm transition-colors duration-500"
                 >
                   <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-bold">Request Reservation</span>
                   <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                 </button>
               </div>

             </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
