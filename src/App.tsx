import { useState } from 'react';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedDestinations from "./components/FeaturedDestinations";
import TravelExperiences from "./components/TravelExperiences";
import PremiumPackages from "./components/PremiumPackages";
import PrivateFleet from "./components/PrivateFleet";
import BookingSystem from "./components/BookingSystem";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import IntroLoader from "./components/IntroLoader";
import { AppProvider } from "./lib/context";
import SearchOverlay from "./components/overlays/SearchOverlay";
import ClientPortal from "./components/overlays/ClientPortal";
import ItemDetailModal from "./components/overlays/ItemDetailModal";

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <AppProvider>
      <div className="relative min-h-screen bg-aether-navy text-aether-white selection:bg-aether-gold selection:text-aether-navy overflow-x-hidden">
        {/* Global Cinematic Noise Texture */}
        <div className="pointer-events-none fixed inset-0 z-[9999] opacity-[0.025] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        
        {!introComplete && <IntroLoader onComplete={() => setIntroComplete(true)} />}
        
        <div className={`transition-opacity duration-1000 ease-[0.16,1,0.3,1] ${introComplete ? 'opacity-100' : 'opacity-0 h-screen overflow-hidden'}`}>
          <Navbar />
          <main className="overflow-x-hidden">
            <Hero />
            <FeaturedDestinations />
            <TravelExperiences />
            <PrivateFleet />
            <PremiumPackages />
            <BookingSystem />
          </main>
          <Footer />
          <Toast />
          <SearchOverlay />
          <ClientPortal />
          <ItemDetailModal />
        </div>
      </div>
    </AppProvider>
  );
}
