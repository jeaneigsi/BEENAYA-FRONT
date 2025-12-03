import React from 'react';
import { Section } from '../ui/Section';
import { SectionId } from '../../types';
import { FileSearch, BoxSelect, ShieldCheck, Ruler } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon, delay }) => (
  <div className="group relative p-8 border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors duration-500 overflow-hidden">
    {/* Hover Glow */}
    <div className="absolute -inset-2 bg-turquoise/20 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" />
    
    <div className="relative z-10">
      <div className="mb-6 text-turquoise p-3 bg-turquoise/10 w-fit rounded-none border border-turquoise/20">
        {icon}
      </div>
      <h3 className="text-2xl font-mono font-bold text-white mb-4 group-hover:text-turquoise transition-colors">{title}</h3>
      <p className="text-frost/60 leading-relaxed font-light">{description}</p>
    </div>
    
    {/* Corner Accents */}
    <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-turquoise/50 opacity-50" />
    <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-turquoise/50 opacity-50" />
  </div>
);

export const Features = () => {
  const features = [
    {
      title: "Regulatory Engine",
      description: "Instantly parse PA, urban agency docs, and zoning laws. Our AI interprets Moroccan real estate regulations into actionable constraints.",
      icon: <FileSearch size={24} />
    },
    {
      title: "3D Massing & Yield",
      description: "Auto-generate voxel-based building envelopes that maximize BUA (Built-Up Area) while adhering to setbacks and height restrictions.",
      icon: <BoxSelect size={24} />
    },
    {
      title: "Risk & Compliance",
      description: "Detect potential legal blockers early. Verify land titles, permitted uses, and environmental constraints before acquiring.",
      icon: <ShieldCheck size={24} />
    },
    {
      title: "Smart Feasibility",
      description: "Financial modeling integrated with physical constraints. Calculate ROI based on real-time construction costs and market data.",
      icon: <Ruler size={24} />
    }
  ];

  return (
    <Section id={SectionId.FEATURES} className="bg-charcoal/50">
      <div className="mb-16 md:flex justify-between items-end border-b border-white/10 pb-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-2">CAPABILITIES</h2>
          <p className="text-turquoise uppercase tracking-widest text-sm">Regulatory Intelligence Suite v2.0</p>
        </div>
        <p className="text-right text-white/40 text-sm font-mono mt-4 md:mt-0 max-w-xs">
          SYSTEM_STATUS: <span className="text-emerald">OPERATIONAL</span><br/>
          DATA_SOURCE: AGENCY_URBAINE
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((f, i) => (
          <FeatureCard key={i} {...f} delay={i * 0.1} />
        ))}
      </div>
    </Section>
  );
};