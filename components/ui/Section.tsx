import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  fullWidth?: boolean;
}

export const Section: React.FC<SectionProps> = ({ id, className = "", children, fullWidth = false }) => {
  return (
    <section id={id} className={`relative min-h-screen flex flex-col justify-center py-20 overflow-hidden ${className}`}>
      {/* Background Grid Lines - Decorative */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-grid-pattern bg-[length:40px_40px]" />
      
      <div className={`relative z-10 w-full ${fullWidth ? '' : 'container mx-auto px-6 md:px-12'}`}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};
