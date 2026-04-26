import { motion } from 'motion/react';
import { Compass, Sparkles, Building, Briefcase } from 'lucide-react';
import { useAppContext } from '../lib/context';

const experiences = [
  {
    title: 'Private Estates',
    icon: Building,
    image: '/../imgs/Private Estates.jpg',
    desc: 'Exclusive access to the most guarded residential masterpieces worldwide.'
  },
  {
    title: 'Epic Expeditions',
    icon: Compass,
    image: '/../imgs/Epic Expeditions.jpg',
    desc: 'Helicopter drops, arctic charters, and journeys to the edge of the world.'
  },
  {
    title: 'Milestone Events',
    icon: Sparkles,
    image: '/imgs/Milestone Events.jpg',
    desc: 'Honeymoons and celebrations elevated to cinematic perfection.'
  },
  {
    title: 'Corporate Elite',
    icon: Briefcase,
    image: '/../imgs/Corporate Elite.jpg',
    desc: 'Seamless, highly discrete travel logistics for executives.'
  }
];

export default function TravelExperiences() {
  const { setModal, setDetailData } = useAppContext();

  return (
    <section id="experiences" className="py-32 bg-[#07121d] relative overflow-hidden">
      <div className="px-6 lg:px-12 max-w-screen-3xl mx-auto relative z-10">
        
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <div className="h-px w-px bg-aether-gold/50 shadow-[0_0_20px_2px_#C9A96E] rounded-full mb-8"></div>
          <p className="text-aether-gold uppercase tracking-[0.4em] text-[10px] font-semibold mb-6">Tailored Pathways</p>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-aether-white leading-[1.1] tracking-tight">
            Journeys of <span className="italic text-aether-sand font-light">Distinction</span>
          </h2>
        </div>

        {/* Horizontal Accordion / Expanding Cards (Desktop) */}
        <div className="flex flex-col lg:flex-row h-auto lg:h-[70vh] gap-4 lg:gap-2">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              onClick={() => {
                setDetailData({
                  type: 'experience',
                  title: exp.title,
                  subtitle: 'Curated Pathway',
                  image: exp.image,
                  description: `${exp.desc}\n\nOur specialized team orchestrates every element of your ${exp.title.toLowerCase()} from inception to execution. We leverage our network of global partners to guarantee seamless progression through every stage of your journey. Security, discretion, and flawless execution are our baseline.`,
                  tags: ['Customizable', 'Dedicated Fixer'],
                });
                setModal('detail');
              }}
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex-1 hover:flex-[3] transition-all duration-[1.2s] ease-[0.16,1,0.3,1] h-[300px] lg:h-full overflow-hidden rounded-sm cursor-pointer border border-aether-white/5 hover:border-aether-gold/30"
            >
              {/* Background */}
              <img 
                src={exp.image} 
                alt={exp.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[2s]"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aether-navy/90 via-aether-navy/40 to-transparent"></div>
              
              {/* Content */}
              <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
                <div className="flex items-center gap-4 mb-4 lg:mb-6 transform lg:translate-y-8 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                  <div className="w-12 h-12 rounded-full border border-aether-white/10 bg-aether-navy/40 backdrop-blur-md flex items-center justify-center group-hover:border-aether-gold/50 group-hover:text-aether-gold transition-colors duration-500">
                    <exp.icon className="w-5 h-5 text-aether-white group-hover:text-aether-gold transition-colors" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl text-aether-white whitespace-nowrap opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-700 delay-100">
                    {exp.title}
                  </h3>
                </div>
                
                <div className="overflow-hidden h-auto lg:h-0 group-hover:h-20 transition-all duration-700 ease-in-out hidden lg:block">
                  <p className="text-aether-sand/80 text-sm leading-relaxed max-w-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-300">
                    {exp.desc}
                  </p>
                </div>

                {/* Mobile description (always visible) */}
                <p className="text-aether-sand/80 text-sm leading-relaxed max-w-sm mt-2 lg:hidden">
                  {exp.desc}
                </p>
              </div>
              
              {/* Vertical Title for non-expanded state on desktop */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end lg:group-hover:opacity-0 transition-opacity duration-300 pointer-events-none hidden lg:flex">
                <h3 className="font-serif text-3xl text-aether-white tracking-wide" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                  {exp.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
