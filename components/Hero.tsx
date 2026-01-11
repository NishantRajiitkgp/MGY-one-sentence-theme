import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { ModuleType } from '../types';

interface HeroProps {
  onKeywordClick: (module: ModuleType) => void;
}

const Hero: React.FC<HeroProps> = ({ onKeywordClick }) => {
  const sentenceParts = [
    { text: "I want to be ", type: 'text' },
    { text: "calm", type: 'keyword', value: ModuleType.CALM },
    { text: ", ", type: 'text' },
    { text: "focused", type: 'keyword', value: ModuleType.FOCUS },
    { text: ", ", type: 'text' },
    { text: "healed", type: 'keyword', value: ModuleType.HEAL },
    { text: ", and ", type: 'text' },
    { text: "disciplined", type: 'keyword', value: ModuleType.DISCIPLINE },
    { text: "...", type: 'text' },
    { text: "without losing ", type: 'text' },
    { text: "myself", type: 'keyword', value: ModuleType.SELF },
    { text: ".", type: 'text' },
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 relative pt-20">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight text-primary">
          {sentenceParts.map((part, index) => (
            <span key={index} className="inline-block">
              {part.type === 'keyword' ? (
                <motion.span
                  whileHover={{ y: -5, color: '#7C3AED' }}
                  className="relative cursor-pointer group inline-block mx-1 md:mx-2 border-b-2 border-transparent hover:border-accent transition-all duration-300"
                  onClick={() => part.value && onKeywordClick(part.value)}
                >
                  {part.text}
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-sans tracking-widest text-secondary whitespace-nowrap bg-white px-2 py-1 shadow-sm border border-divider pointer-events-none">
                    This becomes a module
                  </span>
                </motion.span>
              ) : (
                <span className="text-primary opacity-90">{part.text}</span>
              )}
            </span>
          ))}
        </h1>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center space-y-4"
      >
        <p className="text-sm uppercase tracking-[0.2em] text-secondary">Scroll to unfold meaning</p>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown className="text-accent w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;