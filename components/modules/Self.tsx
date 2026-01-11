import React from 'react';
import { Fingerprint, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Self: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col justify-center items-center text-center">
        <div className="inline-flex items-center space-x-2 text-accent mb-4">
          <Fingerprint size={20} />
          <span className="text-sm font-semibold tracking-widest uppercase">Alignment Map</span>
        </div>
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-12">
          You don’t need a new life.<br/>You need a true one.
        </h2>

        <div className="relative w-full max-w-4xl h-64 md:h-80 border-t border-b border-divider flex items-center justify-between px-4 md:px-20 overflow-hidden">
            {/* Minimal SVG visualization */}
            <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 800 200">
                <path d="M0,100 Q400,0 800,100" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M0,100 Q400,200 800,100" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="400" y1="0" x2="400" y2="200" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
            </svg>

            <div className="z-10 bg-white p-4 border border-divider shadow-sm rounded-lg">
                <p className="text-xs uppercase tracking-widest text-secondary mb-1">Fear</p>
                <p className="font-serif text-lg">What stops you</p>
            </div>

             <div className="z-10 bg-primary text-white p-6 rounded-full shadow-lg">
                <p className="text-xs uppercase tracking-widest mb-1 opacity-70">Core</p>
                <p className="font-serif text-xl">Truth</p>
            </div>

            <div className="z-10 bg-white p-4 border border-divider shadow-sm rounded-lg">
                <p className="text-xs uppercase tracking-widest text-secondary mb-1">Desire</p>
                <p className="font-serif text-lg">What pulls you</p>
            </div>
        </div>

        <button className="mt-12 group text-primary font-medium flex items-center space-x-2 border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors">
            <span>Find Alignment</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
    </div>
  );
};

export default Self;