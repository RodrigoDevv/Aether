import { motion } from 'motion/react';
import { Plane, Ship, Car } from 'lucide-react';
import { useAppContext } from '../lib/context';

const fleetItems = [
  {
    id: 1,
    category: 'Aviation',
    title: 'Global 7500',
    desc: 'The world\'s largest and longest range business jet. Arrive anywhere in absolute comfort.',
    icon: Plane,
    image: '/../imgs/Global 7500.jpg',
    stats: { range: '7,700 nm', capacity: '19 Guests' }
  },
  {
    id: 2,
    category: 'Marine',
    title: 'Oceanco 90m',
    desc: 'A floating sanctuary with hyper-luxury amenities, helipad, and an expedition-ready crew.',
    icon: Ship,
    image: '/../imgs/Oceanco 90m.jpg',
    stats: { range: 'Global', capacity: '12 Guests' }
  },
  {
    id: 3,
    category: 'Transfers',
    title: 'Executive Armored',
    desc: 'Discreet, seamless ground transitions with elite security and unmatched refinement.',
    icon: Car,
    image: '/../imgs/Executive Armored.jpg',
    stats: { range: 'Local', capacity: '4 Guests' }
  }
];

export default function PrivateFleet() {
  const { setModal, setDetailData } = useAppContext();

  return (
    <section id="fleet" className="py-32 px-6 lg:px-12 max-w-screen-3xl mx-auto bg-aether-navy">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-aether-gold/50"></div>
            <p className="text-aether-gold uppercase tracking-[0.4em] text-[10px] font-semibold">The Fleet</p>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-aether-white leading-[1.1] tracking-tight">
            Unrestricted <br/><span className="italic text-aether-sand font-light">Movement</span>
          </h2>
        </div>
        <p className="text-aether-sand/60 text-sm max-w-sm leading-relaxed pb-4">
          Time is the ultimate luxury. Our private aviation, yacht charter, and ground fleet ensures your journey is as flawless as the destination itself.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {fleetItems.map((item, index) => (
          <motion.div
            key={item.id}
            onClick={() => {
               setDetailData({
                 type: 'fleet',
                 title: item.title,
                 subtitle: item.category,
                 image: item.image,
                 description: `${item.desc}\n\nYour vessel is meticulously prepared for your exclusive use. We handle all staffing, routing, clearance, and on-board culinary requirements based on your exacting preferences.`,
                 stats: item.stats,
                 features: ['On-Demand Availability', 'Dedicated Crew', 'Bespoke Amenities', 'Complete Privacy']
               });
               setModal('detail');
            }}
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="group relative h-[400px] lg:h-[450px] w-full overflow-hidden rounded-sm flex items-center"
          >
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transform scale-[1.02] group-hover:scale-105 transition-transform duration-[2s] ease-[0.16,1,0.3,1]"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-aether-navy/60 group-hover:bg-aether-navy/30 transition-colors duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-aether-navy/90 via-aether-navy/50 to-transparent"></div>
            </div>

            {/* Content Content Container */}
            <div className="relative z-10 w-full max-w-4xl px-8 lg:px-16 flex flex-col justify-center gap-6">
              <div className="flex items-center gap-4 mb-2">
                <item.icon className="w-5 h-5 text-aether-gold" strokeWidth={1.5} />
                <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-aether-sand/80">
                  {item.category}
                </span>
              </div>
              
              <h3 className="font-serif text-4xl lg:text-6xl text-aether-white leading-tight">
                {item.title}
              </h3>
              
              <p className="text-aether-sand/70 text-sm lg:text-base max-w-xl leading-relaxed">
                {item.desc}
              </p>

              <div className="flex items-center gap-8 mt-6 pt-6 border-t border-aether-white/10 max-w-md">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-widest text-aether-sand/50">Range</span>
                  <span className="font-mono text-sm text-aether-white">{item.stats.range}</span>
                </div>
                <div className="h-8 w-px bg-aether-white/10"></div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-widest text-aether-sand/50">Capacity</span>
                  <span className="font-mono text-sm text-aether-white">{item.stats.capacity}</span>
                </div>
              </div>
            </div>

            {/* View Specs Button (Hover) */}
            <div className="absolute right-8 lg:right-16 md:bottom-1/2 md:translate-y-1/2 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out hidden md:block">
               <button className="w-32 h-32 rounded-full border border-aether-white/20 bg-aether-navy/40 backdrop-blur-md flex flex-col items-center justify-center gap-2 hover:bg-aether-gold hover:border-aether-gold text-aether-white hover:text-aether-navy transition-colors duration-300">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-center leading-tight">View<br/>Specs</span>
               </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
