import React from 'react';
import { SectionId } from '../types';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navigation = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { label: 'Capabilities', href: `#${SectionId.FEATURES}` },
    { label: 'Simulator', href: `#${SectionId.VISUALIZER}` },
    { label: 'Workflow', href: `#${SectionId.WORKFLOW}` },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 mix-blend-difference text-white">
      <div className="flex items-center justify-between">
        <a href="#" className="text-2xl font-mono font-bold tracking-tighter text-turquoise neon-text">
          BEENAYA
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-mono uppercase tracking-widest text-white/70 hover:text-turquoise transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button className="px-5 py-2 text-xs font-mono font-bold text-charcoal bg-turquoise uppercase tracking-widest hover:bg-white transition-colors">
            Get Access
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-charcoal/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-6 md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-mono text-white hover:text-turquoise"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
