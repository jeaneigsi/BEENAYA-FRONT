import React from 'react';
import { Section } from '../ui/Section';
import { SectionId } from '../../types';
import { motion } from 'framer-motion';

const Step = ({ number, title, text }: { number: string, title: string, text: string }) => (
  <div className="relative pl-12 md:pl-0 border-l border-white/10 md:border-l-0 pb-12 md:pb-0">
    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 bg-charcoal border-2 border-turquoise rounded-full md:hidden" />
    <span className="text-6xl md:text-8xl font-bold text-white/5 font-mono absolute -top-8 -left-4 md:-top-12 md:left-0 z-0 select-none">
      {number}
    </span>
    <div className="relative z-10">
      <h4 className="text-xl font-bold text-white mb-2">{title}</h4>
      <p className="text-sm text-frost/60">{text}</p>
    </div>
  </div>
);

export const Workflow = () => {
  return (
    <Section id={SectionId.WORKFLOW}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-8">
            ACCELERATED<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-turquoise to-emerald">
              DEVELOPMENT CYCLE
            </span>
          </h2>
          <p className="text-frost/70 text-lg font-light mb-12 max-w-md">
            From raw coordinate input to financial feasibility in minutes. Replace weeks of manual zoning checks with instant AI validation.
          </p>
          
          <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-12">
            <Step number="01" title="Input Location" text="Drop a pin, upload a CAD file, or enter land coordinates." />
            <Step number="02" title="AI Analysis" text="Engine cross-references 50+ regulatory documents instantly." />
            <Step number="03" title="Massing Gen" text="Visualize 3D maximize volumes compliant with setbacks." />
            <Step number="04" title="Report" text="Export bank-ready PDF feasibility reports." />
          </div>
        </div>

        {/* Visual representation of workflow */}
        <div className="relative aspect-square border border-white/10 rounded-2xl bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md p-8 flex items-center justify-center overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
          
          {/* Animated Circles */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, ease: "linear", repeat: Infinity }}
            className="absolute w-[140%] h-[140%] border border-dashed border-white/5 rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 15, ease: "linear", repeat: Infinity }}
            className="absolute w-[100%] h-[100%] border border-dashed border-turquoise/20 rounded-full"
          />
          
          <div className="text-center relative z-10">
            <div className="text-6xl mb-4 font-mono font-bold text-white tracking-tighter">
              94<span className="text-2xl text-turquoise">%</span>
            </div>
            <div className="text-xs uppercase tracking-widest text-white/50">Time Saved vs Traditional</div>
          </div>
        </div>
      </div>
    </Section>
  );
};
