import React from 'react';
import { motion } from 'framer-motion';
import { Wind, Play } from 'lucide-react';

const Calm: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-[60vh]">
      <div className="space-y-8">
        <div className="inline-flex items-center space-x-2 text-accent">
          <Wind size={20} />
          <span className="text-sm font-semibold tracking-widest uppercase">Calm Reset</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif">
          Calm isn’t laziness.<br/>
          It’s nervous system control.
        </h2>
        <p className="text-secondary text-lg leading-relaxed max-w-md">
          Most stress is just biological noise. Use our 90-second reset to down-regulate your vagus nerve instantly.
        </p>
        <button className="group flex items-center space-x-3 bg-white border border-divider px-8 py-4 rounded-full hover:border-accent hover:shadow-lg transition-all">
          <span className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
            <Play size={14} fill="currentColor" />
          </span>
          <span className="text-sm font-medium tracking-wide">Start 90-sec Reset</span>
        </button>
      </div>

      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="bg-highlight/30 border border-divider p-12 rounded-2xl flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white to-transparent opacity-50" />
        <div className="relative z-10 w-48 h-48 rounded-full border border-accent/20 flex items-center justify-center animate-pulse">
           <div className="w-32 h-32 rounded-full bg-accent/5 blur-xl" />
           <span className="text-4xl font-serif text-accent">Breathe</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Calm;