import React from 'react';
import { BookOpen } from 'lucide-react';

const Guides: React.FC = () => {
  const chapters = [
    { num: '01', title: 'The Calm Mind', time: '5 min read' },
    { num: '02', title: 'Architecting Focus', time: '8 min read' },
    { num: '03', title: 'The Shadow Self', time: '12 min read' },
    { num: '04', title: 'Joyful Discipline', time: '6 min read' },
  ];

  return (
    <section id="guides" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center space-x-3 mb-16">
            <BookOpen className="text-accent" size={24} />
            <h2 className="text-3xl font-serif">Chapters for the mind.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {chapters.map((chap) => (
                <div key={chap.num} className="group cursor-pointer border-t border-divider pt-6 hover:border-accent transition-colors">
                    <div className="flex justify-between items-baseline mb-4">
                        <span className="text-accent font-mono text-sm">{chap.num}</span>
                        <span className="text-xs text-secondary uppercase tracking-widest">{chap.time}</span>
                    </div>
                    <h3 className="text-2xl font-serif group-hover:text-accent transition-colors">{chap.title}</h3>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Guides;