import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useAppContext } from '../lib/context';

const destinations = [
  {
    id: 1,
    name: 'Bora Bora',
    country: 'French Polynesia',
    image: '/../imgs/4d75a94b352bb5dfc6677a0c338a3829.jpg',
    span: 'col-span-1 md:col-span-8 row-span-2'
  },
  {
    id: 2,
    name: 'Santorini',
    country: 'Greece',
    image: '/../imgs/santorini.jpg',
    span: 'col-span-1 md:col-span-4 row-span-1'
  },
  {
    id: 3,
    name: 'Swiss Alps',
    country: 'Switzerland',
    image: '/../imgs/swiss-alps.png',
    span: 'col-span-1 md:col-span-4 row-span-1'
  },
  {
    id: 4,
    name: 'Marrakech',
    country: 'Morocco',
    image: '/../imgs/marakkech-img.png',
    span: 'col-span-1 md:col-span-5 row-span-1'
  },
  {
    id: 5,
    name: 'Kyoto',
    country: 'Japan',
    image: '/../imgs/kyoto.png',
    span: 'col-span-1 md:col-span-7 row-span-1'
  }
];

export default function FeaturedDestinations() {
  const { setModal, setDetailData } = useAppContext();

  return (
    <section id="destinations" className="py-24 lg:py-40 px-6 lg:px-12 max-w-screen-3xl mx-auto bg-aether-navy relative">
      {/* Background Subtle Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute left-[20%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-aether-sand to-transparent"></div>
        <div className="absolute left-[80%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-aether-sand to-transparent"></div>
      </div>

      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end mb-24 gap-12 relative z-10">
        <div className="max-w-4xl">
          <div className="flex items-center gap-6 mb-8">
            <p className="text-aether-gold uppercase tracking-[0.4em] text-[10px] font-semibold flex items-center gap-4">
              <span className="w-8 h-px bg-aether-gold/50"></span>
              The Collection
            </p>
          </div>
          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl xl:text-[7.5rem] text-aether-white leading-[0.95] tracking-tighter">
            Curated <br className="hidden md:block" /><span className="italic text-aether-sand/80 font-light">Sanctuaries</span>
          </h2>
        </div>
        <div className="flex flex-col items-start xl:items-end gap-6 w-full xl:w-auto">
          <p className="text-aether-sand/60 text-sm max-w-md xl:text-right font-light leading-relaxed">
            Exclusive entry to the world's most guarded estates. We bypass public channels to position you where others cannot reach.
          </p>
          <button onClick={() => setModal('search')} className="group flex items-center gap-6 text-[10px] uppercase tracking-[0.3em] font-semibold text-aether-white hover:text-aether-gold transition-all duration-500 relative overflow-hidden py-4 border-y border-aether-white/10 hover:border-aether-gold/50 w-full xl:w-auto justify-between xl:justify-start px-4 xl:px-0 bg-aether-white/5 xl:bg-transparent">
            <span>Explore Portfolio</span>
            <div className="w-8 h-8 rounded-full border border-aether-white/20 flex items-center justify-center group-hover:bg-aether-gold group-hover:border-aether-gold transition-colors duration-500">
               <ArrowUpRight className="w-3 h-3 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aether-navy transition-all" />
            </div>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-1 md:gap-2 auto-rows-[350px] md:auto-rows-[450px] relative z-10">
        {destinations.map((dest, index) => (
          <motion.div
            key={dest.id}
            onClick={() => {
               setDetailData({
                 type: 'destination',
                 title: dest.name,
                 subtitle: dest.country,
                 image: dest.image,
                 description: `Discover the highly guarded secrets of ${dest.name}. Our local fixers provide unparalleled access to private estates, Michelin-starred culinary journeys, and experiences closed off to the general public.\n\nAether curates every detail, ensuring your time in ${dest.country} is profoundly transformational, entirely secure, and utterly seamless.`,
                 tags: ['Exclusive Access', 'Private Aviation', 'Curated Itinerary'],
                 stats: { 'Avg Temp': '24°C', 'Best Time': 'May - Oct' }
               });
               setModal('detail');
            }}
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative overflow-hidden bg-aether-navy ${dest.span} cursor-pointer border border-aether-white/5 hover:border-aether-gold/30 transition-colors duration-700`}
          >
            {/* Image & Zoom Effect */}
            <div className="absolute inset-0 w-full h-full overflow-hidden p-2">
               <div className="w-full h-full relative overflow-hidden rounded-sm">
                 <img
                   src={dest.image}
                   alt={dest.name}
                   className="w-full h-full object-cover transform scale-[1.03] group-hover:scale-110 group-hover:rotate-1 transition-all duration-[2s] ease-[0.16,1,0.3,1] opacity-70 group-hover:opacity-100"
                   referrerPolicy="no-referrer"
                   loading="lazy"
                   decoding="async"
                 />
                 <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-aether-navy/90"></div>
                 {index === 0 && <div className="absolute inset-0 bg-aether-navy/20 mix-blend-overlay"></div>}
               </div>
            </div>
            
            {/* Content Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 flex flex-col justify-end pointer-events-none">
              <div className="flex justify-between items-end mb-4 overflow-hidden">
                 <p className="text-[9px] font-mono tracking-[0.4em] text-aether-gold transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[0.16,1,0.3,1]">
                   {dest.country.toUpperCase()}
                 </p>
                 <span className="text-[10px] font-mono text-aether-sand/40 tracking-widest group-hover:text-aether-gold/60 transition-colors duration-500">
                   0{index + 1}
                 </span>
              </div>
              
              <div className="relative border-t border-aether-white/10 pt-6 group-hover:border-aether-gold/30 transition-colors duration-700">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-3xl md:text-5xl text-aether-white tracking-wide font-light">
                    {dest.name}
                  </h3>
                  <div className="w-8 h-8 rounded-full border border-aether-white/10 flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-100 bg-aether-navy/50 backdrop-blur-sm">
                    <ArrowUpRight className="w-3 h-3 text-aether-white group-hover:text-aether-gold transition-colors" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
