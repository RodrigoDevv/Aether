import { motion } from 'motion/react';
import { ArrowRight, Clock } from 'lucide-react';
import { useAppContext } from '../lib/context';

const packages = [
  {
    id: 1,
    title: 'Amalfi Coast Masterpiece',
    duration: '7 Days',
    price: 'From $15,000',
    desc: 'Private sea-cliff villa, chartered Riva yacht, and exclusive access to Michelin kitchens.',
    image: '/../imgs/Amalfi Coast Masterpiece.jpg',
    edition: 'Limited Edition'
  },
  {
    id: 2,
    title: 'The Serengeti Migration',
    duration: '10 Days',
    price: 'From $22,000',
    desc: 'A private mobile camp following the great migration, guided by top-tier conservationists.',
    image: '/../imgs/The Serengeti Migration.jpg',
    edition: 'Signature Series'
  },
  {
    id: 3,
    title: 'The Maldivian Atoll',
    duration: '5 Days',
    price: 'From $18,500',
    desc: 'Exclusive use of a private atoll island with absolute isolation and a dedicated staff of 20.',
    image: '/../imgs/The Maldivian Atoll.jpg',
    edition: 'Ultra Premium'
  }
];

export default function PremiumPackages() {
  const { setModal, setDetailData } = useAppContext();

  return (
    <section id="packages" className="py-32 px-6 lg:px-12 max-w-screen-3xl mx-auto bg-aether-navy">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-aether-gold/50"></div>
            <p className="text-aether-gold uppercase tracking-[0.4em] text-[10px] font-semibold">The Portfolio</p>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl text-aether-white leading-[1.1] tracking-tight">
            Reserve <span className="italic text-aether-sand font-light">Exclusivity</span>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
        {packages.map((pkg, index) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="group relative"
          >
            {/* The Border / Frame */}
            <div className="p-3 border border-aether-white/5 group-hover:border-aether-gold/30 rounded-sm transition-colors duration-700 bg-[#07121d]/50 backdrop-blur-sm h-full flex flex-col">
              
              <div className="relative h-80 overflow-hidden rounded-sm mb-6">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[2s] ease-[0.16,1,0.3,1]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-aether-navy/30 group-hover:bg-transparent transition-colors duration-700 mix-blend-overlay"></div>
                
                {/* Badge */}
                <div className="absolute top-4 left-4 bg-aether-navy/80 border border-aether-white/10 backdrop-blur-md px-3 py-1.5 rounded-sm flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-aether-gold rounded-full animate-pulse"></div>
                  <span className="text-[9px] uppercase tracking-widest text-aether-sand pb-[1px]">{pkg.edition}</span>
                </div>
              </div>
              
              <div className="flex-1 px-4 pb-6 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-serif text-3xl text-aether-white leading-tight max-w-[70%]">
                    {pkg.title}
                  </h3>
                  <div className="text-right">
                    <p className="text-aether-gold font-serif text-xl">{pkg.price}</p>
                    <p className="flex items-center gap-1.5 text-aether-sand/50 text-[10px] uppercase tracking-widest mt-1 justify-end">
                      <Clock className="w-3 h-3" /> {pkg.duration}
                    </p>
                  </div>
                </div>
                
                <p className="text-aether-sand/70 text-sm leading-relaxed mb-8 flex-1">
                  {pkg.desc}
                </p>
                
                <div className="pt-6 border-t border-aether-white/10">
                  <button onClick={() => {
                     setDetailData({
                       type: 'package',
                       title: pkg.title,
                       subtitle: pkg.edition,
                       image: pkg.image,
                       description: `${pkg.desc}\n\nThis limited-edition itinerary has been precisely crafted by Aether's master designers. It offers an unbroken thread of luxury from your departure to your return.\n\nEvery detail—from the thread count of your linens to the vintage of the wine poured at your private cliffside dinner—has been considered and optimized.`,
                       stats: { 'Duration': pkg.duration, 'Investment': pkg.price },
                       features: ['All Transfers Included', '24/7 Remote Concierge', 'Priority Reservations', 'Private Guides']
                     });
                     setModal('detail');
                  }} className="flex items-center justify-between w-full text-[10px] uppercase tracking-[0.2em] font-semibold text-aether-white hover:text-aether-gold transition-colors duration-300">
                    View Itinerary
                    <div className="w-8 h-8 rounded-full border border-aether-white/20 flex items-center justify-center group-hover:border-aether-gold transition-colors duration-300 relative overflow-hidden group/icon">
                      <div className="absolute inset-0 bg-aether-gold transform -translate-x-full group-hover/icon:translate-x-0 transition-transform duration-300"></div>
                      <ArrowRight className="w-3.5 h-3.5 relative z-10 group-hover/icon:text-aether-navy transition-colors duration-300" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
