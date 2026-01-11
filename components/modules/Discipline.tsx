import React, { useState } from 'react';
import { CheckCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const actions = [
  "Do the hard thing first.",
  "Write one sentence.",
  "Put on your running shoes.",
  "Drink a glass of water.",
  "Turn off your phone for 15m.",
  "Make your bed."
];

const Discipline: React.FC = () => {
  const [action, setAction] = useState<string | null>(null);

  const generateAction = () => {
    const random = actions[Math.floor(Math.random() * actions.length)];
    setAction(random);
  };

  return (
    <div className="min-h-[60vh] flex flex-col md:flex-row items-center justify-between gap-12">
      <div className="flex-1">
        <div className="inline-flex items-center space-x-2 text-accent mb-4">
          <CheckCircle size={20} />
          <span className="text-sm font-semibold tracking-widest uppercase">Discipline Mode</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Discipline isn’t intensity.<br/>It’s honesty.</h2>
        <p className="text-secondary text-lg mb-8 max-w-md">
          Stop planning the mountain. Just take one identity-based step.
        </p>
        
        <button 
          onClick={generateAction}
          className="bg-primary text-white px-8 py-4 rounded-lg hover:bg-secondary transition-colors text-sm uppercase tracking-widest flex items-center space-x-2"
        >
          <span>Give me one action</span>
          <RefreshCw size={16} />
        </button>
      </div>

      <div className="flex-1 w-full flex justify-center">
        <div className="w-full max-w-sm aspect-square border border-divider rounded-xl flex items-center justify-center p-8 bg-white shadow-sm relative overflow-hidden">
           <AnimatePresence mode="wait">
            {action ? (
                <motion.div
                    key={action}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="text-center"
                >
                    <span className="text-6xl text-accent/20 font-serif absolute top-4 left-4">"</span>
                    <h3 className="text-3xl font-serif leading-tight">{action}</h3>
                </motion.div>
            ) : (
                <span className="text-secondary/40 text-sm uppercase tracking-widest">Waiting for intent...</span>
            )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Discipline;