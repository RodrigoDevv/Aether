import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, ArrowRight } from 'lucide-react';
import { useAppContext } from '../../lib/context';
import { toast } from '../../lib/toast';

export default function ClientPortal() {
  const { modal, setModal } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);

  if (modal !== 'portal') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModal('none');
    toast(
      isLogin ? 'Authentication Successful' : 'Request Submitted',
      isLogin ? 'Welcome back to the Aether client zone.' : 'Your application for private membership is under review.'
    );
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex"
      >
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-aether-navy/90 backdrop-blur-md" onClick={() => setModal('none')} />

        <div className="relative m-auto w-full max-w-5xl h-[80vh] min-h-[600px] flex overflow-hidden shadow-2xl border border-aether-white/10 rounded-sm">
          
          {/* Close Button */}
          <button 
            onClick={() => setModal('none')}
            className="absolute top-6 right-6 z-20 text-aether-white/50 hover:text-aether-white transition-colors p-2"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Side: Image */}
          <div className="hidden lg:block w-1/2 relative bg-black">
            <img 
              src="/../imgs/Hoteel.jpg" 
              alt="Luxury Hotel Client" 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-aether-navy via-transparent to-aether-navy/50"></div>
            <div className="absolute bottom-12 left-12 right-12">
              <h2 className="font-serif text-4xl text-aether-white mb-4">Aether<br/>Private Client</h2>
              <p className="text-sm text-aether-sand/80 leading-relaxed max-w-xs">
                An exclusive portal for managing your bespoke journeys, private fleet bookings, and accessing global intelligence.
              </p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="w-full lg:w-1/2 bg-aether-navy flex flex-col justify-center px-8 sm:px-16 lg:px-20 relative z-10">
            <div className="mb-12">
               <div className="flex items-center gap-3 mb-6">
                 <Lock className="text-aether-gold w-5 h-5" />
                 <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-aether-gold">Secure Gateway</span>
               </div>
               <h3 className="font-serif text-3xl md:text-4xl text-aether-white mb-2">
                 {isLogin ? 'Client Authentication' : 'Request Membership'}
               </h3>
               <p className="text-aether-sand/60 text-sm">
                 {isLogin ? 'Enter your credentials to access your itineraries.' : 'Membership is extended to distinguished travelers by invitation or application.'}
               </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative group/input">
                <input 
                  type="email" 
                  id="portal-email"
                  required
                  className="w-full bg-transparent border-b border-aether-white/20 py-4 text-aether-white focus:outline-none focus:border-aether-gold transition-colors peer placeholder:text-transparent"
                  placeholder="Email Address"
                />
                <label 
                  htmlFor="portal-email"
                  className="absolute left-0 top-4 text-aether-sand/50 text-sm transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-aether-gold peer-focus:uppercase peer-focus:tracking-[0.1em] peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.1em]"
                >
                  Email Address
                </label>
              </div>

              {isLogin && (
                <div className="relative group/input">
                  <input 
                    type="password" 
                    id="portal-password"
                    required
                    className="w-full bg-transparent border-b border-aether-white/20 py-4 text-aether-white focus:outline-none focus:border-aether-gold transition-colors peer placeholder:text-transparent"
                    placeholder="Password"
                  />
                  <label 
                    htmlFor="portal-password"
                    className="absolute left-0 top-4 text-aether-sand/50 text-sm transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-aether-gold peer-focus:uppercase peer-focus:tracking-[0.1em] peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.1em]"
                  >
                    Password
                  </label>
                </div>
              )}

              {!isLogin && (
                <div className="relative group/input">
                  <input 
                    type="text" 
                    id="portal-referral"
                    className="w-full bg-transparent border-b border-aether-white/20 py-4 text-aether-white focus:outline-none focus:border-aether-gold transition-colors peer placeholder:text-transparent"
                    placeholder="Referral Code (Optional)"
                  />
                  <label 
                    htmlFor="portal-referral"
                    className="absolute left-0 top-4 text-aether-sand/50 text-sm transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-aether-gold peer-focus:uppercase peer-focus:tracking-[0.1em] peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.1em]"
                  >
                    Referral Code (Optional)
                  </label>
                </div>
              )}

              <div className="pt-6">
                <button type="submit" className="w-full border border-aether-white/20 hover:border-aether-gold text-aether-white hover:text-aether-gold py-4 uppercase tracking-[0.2em] text-[10px] font-bold transition-all duration-300 flex items-center justify-center gap-3">
                  <span>{isLogin ? 'Authenticate' : 'Submit Application'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-4 text-center">
                 <button 
                   type="button" 
                   onClick={() => setIsLogin(!isLogin)}
                   className="text-[10px] uppercase tracking-[0.1em] text-aether-sand/50 hover:text-aether-white transition-colors"
                 >
                   {isLogin ? 'Apply for membership' : 'Already a member? Login'}
                 </button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
