import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export default function Toast() {
  const [toasts, setToasts] = useState<Array<{ id: number, message: string, description?: string }>>([]);

  useEffect(() => {
    const handleToast = (e: any) => {
      const id = Date.now();
      setToasts(prev => [...prev, { id, ...e.detail }]);
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 4000);
    };
    window.addEventListener('aether-toast', handleToast);
    return () => window.removeEventListener('aether-toast', handleToast);
  }, []);

  return (
    <div className="fixed bottom-6 md:bottom-12 right-6 md:right-12 z-[100] flex flex-col gap-4 pointer-events-none">
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="bg-aether-navy border border-aether-white/10 shadow-2xl p-4 pr-12 rounded-sm w-[calc(100vw-3rem)] md:w-auto md:min-w-[300px] pointer-events-auto relative"
          >
            <div className="w-1 absolute left-0 top-0 bottom-0 bg-aether-gold"></div>
            <h4 className="text-aether-white font-serif text-lg leading-tight mb-1">{t.message}</h4>
            {t.description && <p className="text-aether-sand/60 text-xs">{t.description}</p>}
            <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="absolute right-4 top-4 text-aether-white/50 hover:text-aether-white transition-colors">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
