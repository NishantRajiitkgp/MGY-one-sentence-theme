import React from 'react';
import { Heart, Shield } from 'lucide-react';

const Heal: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col justify-center">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 text-accent mb-4">
          <Heart size={20} />
          <span className="text-sm font-semibold tracking-widest uppercase">Shadow Work</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif">Healing begins when you stop fighting yourself.</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-divider border border-divider rounded-2xl overflow-hidden">
        <div className="bg-white p-12 hover:bg-gray-50 transition-colors">
            <div className="flex items-center space-x-3 mb-6 text-red-400">
                <Shield size={24} />
                <h3 className="text-lg font-serif italic">The Trigger</h3>
            </div>
            <p className="text-2xl font-serif mb-8">"Why does this hurt right now?"</p>
            <textarea 
                className="w-full bg-transparent border-b border-divider focus:border-accent outline-none py-2 text-secondary resize-none h-24"
                placeholder="Describe the friction..."
            ></textarea>
        </div>
        
        <div className="bg-white p-12 hover:bg-highlight/20 transition-colors">
            <div className="flex items-center space-x-3 mb-6 text-accent">
                <Heart size={24} />
                <h3 className="text-lg font-serif italic">The Unmet Need</h3>
            </div>
            <p className="text-2xl font-serif mb-8">"What is it trying to protect?"</p>
            <textarea 
                className="w-full bg-transparent border-b border-divider focus:border-accent outline-none py-2 text-secondary resize-none h-24"
                placeholder="Identify the root..."
            ></textarea>
        </div>
      </div>
    </div>
  );
};

export default Heal;