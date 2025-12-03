import React from 'react';
import { Section } from '../ui/Section';
import { SectionId } from '../../types';
import { Scan, Maximize, GitCommit } from 'lucide-react';

export const Visualizer = () => {
  return (
    <Section id={SectionId.VISUALIZER} fullWidth>
      <div className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden border-y border-white/10 bg-black/20 backdrop-blur-sm">
        
        {/* Overlay UI - The "Simulator" HUD */}
        <div className="absolute top-10 left-10 md:left-20 z-20 pointer-events-none">
          <div className="glass-panel p-6 max-w-xs border-l-4 border-l-turquoise">
            <h3 className="text-xl font-bold text-white mb-1">PLOT #8921-B</h3>
            <p className="text-xs text-turquoise mb-4 font-mono">DISTRICT: ANFA SUPERIOR</p>
            
            <div className="space-y-3 font-mono text-xs text-white/80">
              <div className="flex justify-between border-b border-white/10 pb-1">
                <span>Total Area</span>
                <span>2,450 m²</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1">
                <span>Max Height</span>
                <span>R+5 (21m)</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1">
                <span>CUS (Coefficient)</span>
                <span>4.5</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1">
                <span>Setback (Street)</span>
                <span>5.0m</span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 right-10 md:right-20 z-20 flex gap-4 pointer-events-auto">
          <button className="glass-panel p-4 hover:bg-turquoise/20 transition-colors text-white group">
            <Scan className="group-hover:text-turquoise" />
          </button>
           <button className="glass-panel p-4 hover:bg-turquoise/20 transition-colors text-white group">
            <Maximize className="group-hover:text-turquoise" />
          </button>
           <button className="glass-panel p-4 hover:bg-turquoise/20 transition-colors text-white group">
            <GitCommit className="group-hover:text-turquoise" />
          </button>
        </div>

        {/* Center Text telling user to interact (since background is 3D) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-auto cursor-help">
            <div className="w-[300px] h-[300px] border border-dashed border-white/20 rounded-full animate-[spin_10s_linear_infinite] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <span className="text-white/50 text-xs font-mono tracking-[0.2em] bg-black/50 px-2 py-1">INTERACTIVE_VIEWPORT::ACTIVE</span>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-6 md:px-12 py-8 flex justify-between items-center text-xs font-mono text-white/40 uppercase">
        <span>Processing: Voxel_Grid_Generation</span>
        <span>Latency: 12ms</span>
      </div>
    </Section>
  );
};
