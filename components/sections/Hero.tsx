import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { ArrowRight, MapPin, Layers } from 'lucide-react';
import { SectionId } from '../../types';

export const Hero = () => {
  return (
    <section id={SectionId.HERO} className="relative h-screen flex flex-col justify-center px-6 md:px-12 pt-20">
      
      {/* Decorative HUD Elements */}
      <div className="absolute top-32 right-12 hidden md:flex flex-col items-end gap-2 font-mono text-[10px] text-turquoise/60">
        <div className="flex items-center gap-2">
          <span>LAT: 33.5731° N</span>
          <MapPin size={12} />
        </div>
        <div className="flex items-center gap-2">
          <span>LNG: 7.5898° W</span>
          <Layers size={12} />
        </div>
        <span>CASABLANCA_PRIME_ZONE</span>
      </div>

      <div className="max-w-5xl z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
           <span className="inline-block mb-4 px-3 py-1 rounded-full border border-laser/30 bg-laser/5 text-laser font-mono text-xs uppercase tracking-widest">
            AI-Powered Urban Intelligence
          </span>
        </motion.div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 mb-8">
          <motion.span
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="block"
          >
            INSTANT
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="block text-stroke-white md:ml-24 text-white"
          >
            REAL-ESTATE
          </motion.span>
          <motion.div
             initial={{ opacity: 0, y: 100 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
             className="flex items-center gap-4 md:gap-8"
          >
            <span className="text-turquoise neon-text">FEASIBILITY</span>
             <div className="h-4 w-24 md:h-8 md:w-48 bg-turquoise/20 border border-turquoise/50 relative overflow-hidden hidden sm:block">
                <div className="absolute inset-0 bg-turquoise/40 w-1/2 animate-[loading_2s_ease-in-out_infinite]" />
             </div>
          </motion.div>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="max-w-xl text-lg md:text-xl text-frost/70 font-sans font-light leading-relaxed mb-10 md:ml-24"
        >
          Validate land parcels in seconds. Query complex Moroccan zoning regulations with natural language. 
          Generate architect-grade massing studies instantly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex flex-col sm:flex-row gap-4 md:ml-24"
        >
          <Button>
            Start Analysis <ArrowRight size={16} />
          </Button>
          <Button variant="secondary">
            View Demo Reel
          </Button>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
      </motion.div>
    </section>
  );
};
