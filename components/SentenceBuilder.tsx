import React, { useState } from 'react';
import { motion, Reorder } from 'framer-motion';

const initialWords = [
  { id: 'calm', label: 'calm' },
  { id: 'courageous', label: 'courageous' },
  { id: 'focused', label: 'focused' },
  { id: 'loved', label: 'loved' },
  { id: 'disciplined', label: 'disciplined' },
  { id: 'free', label: 'free' },
];

const SentenceBuilder: React.FC = () => {
  const [selectedWords, setSelectedWords] = useState<string[]>(['calm', 'focused', 'free']);

  const toggleWord = (word: string) => {
    if (selectedWords.includes(word)) {
      if (selectedWords.length > 1) {
        setSelectedWords(selectedWords.filter(w => w !== word));
      }
    } else {
      if (selectedWords.length < 3) {
        setSelectedWords([...selectedWords, word]);
      }
    }
  };

  return (
    <section className="py-32 px-6 bg-highlight/30">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-secondary mb-12">Build your intention</h3>
        
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-divider mb-12">
            <h2 className="text-3xl md:text-5xl font-serif leading-tight">
                "I want to be <br className="md:hidden" />
                {selectedWords.map((word, index) => (
                    <span key={word} className="text-accent underline decoration-accent/30 underline-offset-4 mx-2">
                        {word}
                    </span>
                ))}
                <br />
                without losing myself."
            </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
            {initialWords.map((item) => (
                <button
                    key={item.id}
                    onClick={() => toggleWord(item.label)}
                    className={`px-6 py-3 rounded-full text-lg font-serif transition-all duration-300 ${
                        selectedWords.includes(item.label) 
                        ? 'bg-accent text-white shadow-lg scale-105' 
                        : 'bg-white border border-divider text-secondary hover:border-accent hover:text-accent'
                    }`}
                >
                    {item.label}
                </button>
            ))}
        </div>

        <button className="bg-primary text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-accent transition-colors">
            Start My {selectedWords[0]} Journey
        </button>
      </div>
    </section>
  );
};

export default SentenceBuilder;