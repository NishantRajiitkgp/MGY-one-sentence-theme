import React from 'react';

const Membership: React.FC = () => {
  return (
    <section id="membership" className="py-32 px-6 bg-primary text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-serif mb-6">Depth Access</h2>
            <p className="text-gray-400 text-lg">Commit to the practice.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 max-w-4xl mx-auto">
            <div className="border border-gray-800 p-10 rounded-2xl hover:border-gray-600 transition-colors">
                <h3 className="text-2xl font-serif mb-4">Free</h3>
                <p className="text-gray-400 mb-8 h-12">For daily clarity and basic resets.</p>
                <ul className="space-y-4 mb-12 text-sm text-gray-300">
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-gray-500 rounded-full mr-3"></span>Access to Calm Module</li>
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-gray-500 rounded-full mr-3"></span>1 Focus Plan / week</li>
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-gray-500 rounded-full mr-3"></span>Community Essays</li>
                </ul>
                <button className="w-full py-4 border border-gray-700 rounded-full hover:bg-white hover:text-black transition-all uppercase tracking-widest text-xs">
                    Join Free
                </button>
            </div>

            <div className="border border-accent p-10 rounded-2xl bg-gray-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-accent text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">Recommended</div>
                <h3 className="text-2xl font-serif mb-4 text-white">Plus</h3>
                <p className="text-gray-400 mb-8 h-12">For deep work, healing & full alignment.</p>
                <ul className="space-y-4 mb-12 text-sm text-gray-300">
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-3"></span>Unlimited Focus Protocols</li>
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-3"></span>Shadow Work Journals</li>
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-3"></span>Full Alignment Map</li>
                </ul>
                <button className="w-full py-4 bg-accent text-white rounded-full hover:bg-opacity-90 transition-all uppercase tracking-widest text-xs shadow-[0_0_20px_rgba(124,58,237,0.3)]">
                    Start 7-Day Trial
                </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Membership;