import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Extend window interface to include gtag for TypeScript
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

/**
 * App component: A minimalist homepage for ludemann.com
 * Features a high-quality Sardinian beach image and clean typography.
 */
const App: React.FC = () => {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowConsent(true);
    } else if (consent === 'accepted') {
      updateGoogleConsent('granted');
    }
  }, []);

  const updateGoogleConsent = (status: 'granted' | 'denied') => {
    if (window.gtag) {
      window.gtag('consent', 'update', {
        'analytics_storage': status,
        'ad_storage': status,
        'ad_user_data': status,
        'ad_personalization': status
      });
    }
  };

  const handleConsent = (choice: 'accepted' | 'declined') => {
    localStorage.setItem('cookie-consent', choice);
    updateGoogleConsent(choice === 'accepted' ? 'granted' : 'denied');
    setShowConsent(false);
  };

  // Using a high-quality Sardinian beach image (Porto Giunco, Villasimius)
  const beachImageUrl = "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&q=80&w=1920&h=800";

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      {/* Hero Image Section with Enhanced Cinemagraph Animations */}
      <header className="w-full h-[55vh] relative overflow-hidden bg-slate-100">
        {/* Base Image with more visible Ken Burns Effect */}
        <motion.img 
          src={beachImageUrl} 
          alt="Sardinian Beach" 
          className="w-full h-full object-cover"
          loading="eager"
          animate={{
            scale: [1, 1.08, 1],
            x: [0, -20, 0],
            y: [0, -10, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          referrerPolicy="no-referrer"
        />

        {/* More visible Clouds */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-soft-light opacity-60">
          <motion.div 
            className="absolute top-[8%] left-[-40%] w-[100%] h-[40%] bg-white/30 blur-[120px] rounded-full"
            animate={{ x: ['-20%', '150%'] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute top-[15%] left-[-20%] w-[60%] h-[30%] bg-white/40 blur-[100px] rounded-full"
            animate={{ x: ['-10%', '200%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear", delay: 5 }}
          />
          <motion.div 
            className="absolute top-[20%] left-[-50%] w-[80%] h-[40%] bg-white/20 blur-[140px] rounded-full"
            animate={{ x: ['150%', '-50%'] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {/* Enhanced Water Movement Simulation */}
        <div className="absolute bottom-0 left-0 right-0 h-[45%] pointer-events-none overflow-hidden">
          {/* Surface Shimmer - More pronounced opacity changes */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-cyan-300/10 via-white/20 to-transparent"
            animate={{
              opacity: [0.2, 0.6, 0.2],
              scaleY: [1, 1.05, 1],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Wave highlights */}
          <motion.div 
            className="absolute inset-0 bg-white/10"
            style={{ maskImage: 'linear-gradient(to top, black, transparent)' }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Sparkles crossing the water more frequently */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white/50 blur-[2px] rounded-full"
              style={{
                width: 150,
                height: 1.5,
                top: `${20 + i * 10}%`,
                left: '-30%',
              }}
              animate={{
                x: ['-10vw', '130vw'],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: 6 + i,
                repeat: Infinity,
                delay: i * 2,
                ease: "linear"
              }}
            />
          ))}
        </div>

        {/* Subtle Vignette for atmospheric depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-transparent pointer-events-none" />
      </header>

      {/* Main Content Section */}
      <main className="flex-grow flex flex-col items-center justify-center bg-white relative z-10">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-extralight text-slate-900 tracking-[0.2em] lowercase px-4">
            ludemann.com
          </h1>
          
          <div className="mt-12">
            <a 
              href="https://gcp-ai-studio.ludemann.com" 
              className="text-slate-500 text-sm font-medium tracking-[0.3em] uppercase hover:text-slate-800 transition-all duration-300 border-b border-transparent hover:border-slate-800 pb-1"
            >
              Test
            </a>
          </div>
        </motion.div>
      </main>

      {/* Consent Banner */}
      <AnimatePresence>
        {showConsent && (
          <motion.div 
            className="fixed bottom-0 left-0 right-0 p-4 z-50"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="max-w-xl mx-auto bg-white border border-slate-100 shadow-xl rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-500 font-light text-center md:text-left">
                We use cookies to improve our services.
              </p>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => handleConsent('declined')}
                  className="text-[10px] font-semibold text-slate-400 hover:text-slate-600 uppercase tracking-widest"
                >
                  Decline
                </button>
                <button 
                  onClick={() => handleConsent('accepted')}
                  className="px-6 py-2 bg-slate-900 text-white text-[10px] font-semibold rounded uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-sm"
                >
                  Accept
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        body {
          background-color: white;
          -webkit-font-smoothing: antialiased;
        }
      `}</style>
    </div>
  );
};

export default App;