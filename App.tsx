import React, { useEffect, useState } from 'react';
import { CityScene } from './components/3d/CityScene';
import { Navigation } from './components/Navigation';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { Visualizer } from './components/sections/Visualizer';
import { Workflow } from './components/sections/Workflow';
import { Button } from './components/ui/Button';
import { ArrowRight } from 'lucide-react';

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer' || target.tagName === 'BUTTON' || target.tagName === 'A');
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <div className="hidden md:block">
      <div 
        className="cursor-dot fixed pointer-events-none z-[9999]"
        style={{ left: position.x, top: position.y }}
      />
      <div 
        className={`cursor-outline fixed pointer-events-none z-[9999] transition-all duration-150 ease-out ${isPointer ? 'scale-150 border-turquoise bg-turquoise/10' : ''}`}
        style={{ 
          left: position.x, 
          top: position.y,
        }}
      />
    </div>
  );
};

const Footer = () => (
  <footer className="bg-charcoal border-t border-white/10 py-20 px-6 md:px-12 relative overflow-hidden">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
      <div className="col-span-1 md:col-span-2">
        <h2 className="text-3xl font-bold font-mono text-white mb-6">BEENAYA</h2>
        <p className="text-white/50 max-w-sm mb-8">
          The new standard for architectural intelligence in Morocco. 
          Bridging the gap between regulation and realization.
        </p>
        <div className="flex gap-4">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="bg-white/5 border border-white/10 px-4 py-2 text-white outline-none focus:border-turquoise transition-colors"
          />
          <Button variant="outline" className="px-6">Join Waitlist</Button>
        </div>
      </div>
      
      <div>
        <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-xs">Platform</h4>
        <ul className="space-y-2 text-white/50 text-sm">
          <li className="hover:text-turquoise cursor-pointer transition-colors">Regulatory Search</li>
          <li className="hover:text-turquoise cursor-pointer transition-colors">Feasibility Engine</li>
          <li className="hover:text-turquoise cursor-pointer transition-colors">Market Data</li>
          <li className="hover:text-turquoise cursor-pointer transition-colors">API Access</li>
        </ul>
      </div>
      
      <div>
        <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-xs">Contact</h4>
        <ul className="space-y-2 text-white/50 text-sm">
          <li>Casablanca, Morocco</li>
          <li>hello@beenaya.ma</li>
          <li>+212 5 22 00 00 00</li>
        </ul>
      </div>
    </div>
    
    <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-white/30 text-xs">
      <p>© 2024 BEENAYA. All rights reserved.</p>
      <div className="flex gap-6 mt-4 md:mt-0">
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
      </div>
    </div>
    
    <div className="absolute bottom-0 right-0 p-40 bg-turquoise/5 blur-[100px] pointer-events-none" />
  </footer>
)

function App() {
  return (
    <main className="bg-charcoal text-frost selection:bg-turquoise selection:text-charcoal cursor-none">
      <Cursor />
      <CityScene />
      <Navigation />
      
      <div className="relative z-10">
        <Hero />
        <Features />
        <Visualizer />
        <Workflow />
        
        {/* Call to Action Section */}
        <section className="py-32 px-6 relative flex flex-col items-center justify-center text-center overflow-hidden">
           <div className="absolute inset-0 bg-turquoise/5" />
           <div className="relative z-10 max-w-3xl">
             <h2 className="text-5xl md:text-7xl font-bold font-mono text-white mb-8 tracking-tighter">
               BUILD SMARTER.
             </h2>
             <p className="text-xl text-white/60 mb-10 font-light">
               Stop guessing. Start simulating. Join the top developers using Beenaya to secure the best land deals.
             </p>
             <Button className="scale-125">
               Request Early Access <ArrowRight size={16} />
             </Button>
           </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}

export default App;
