import React from 'react';
import { Target, Zap, Clock, Brain } from 'lucide-react';

const Focus: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col justify-center">
      <div className="mb-12">
        <div className="inline-flex items-center space-x-2 text-accent mb-4">
          <Target size={20} />
          <span className="text-sm font-semibold tracking-widest uppercase">Focus Protocol</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Focus is not force. It’s design.</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Zap, title: "Prepare", desc: "Clear cognitive residue." },
          { icon: Clock, title: "Time Block", desc: "90m Sprint / 20m Rest." },
          { icon: Brain, title: "Execute", desc: "Single-task immersion." },
        ].map((item, idx) => (
          <div key={idx} className="border border-divider p-8 rounded-xl hover:border-accent/50 transition-colors group bg-white">
            <item.icon className="w-8 h-8 text-secondary group-hover:text-accent mb-4 transition-colors" />
            <h3 className="text-xl font-serif mb-2">{item.title}</h3>
            <p className="text-secondary text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3 items-center">
        <span className="text-sm text-secondary mr-2">Tailor for:</span>
        {['Deep Work', 'Exams', 'Creative Flow', 'Coding'].map(tag => (
          <button key={tag} className="px-4 py-2 rounded-full border border-divider text-xs uppercase tracking-wider hover:bg-primary hover:text-white transition-all">
            {tag}
          </button>
        ))}
        <button className="ml-auto text-accent text-sm font-medium border-b border-accent hover:opacity-70">
          Generate Focus Plan &rarr;
        </button>
      </div>
    </div>
  );
};

export default Focus;