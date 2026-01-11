import React from 'react';

const Testimonials: React.FC = () => {
  const quotes = [
    { text: "I stopped hating my mind.", author: "Sarah J." },
    { text: "Now I understand it.", author: "Marcus T." },
    { text: "Finally, silence.", author: "Elena R." },
  ];

  return (
    <section className="py-24 px-6 border-b border-divider">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {quotes.map((quote, idx) => (
            <div key={idx} className="space-y-4">
                <p className="font-serif text-2xl md:text-3xl italic text-primary">"{quote.text}"</p>
                <p className="text-xs uppercase tracking-widest text-secondary">— {quote.author}</p>
            </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;