import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-divider">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0">
        <div className="text-center md:text-left">
            <h4 className="font-serif text-2xl font-bold mb-2">MGY</h4>
            <p className="text-secondary text-sm">Mind. Guru. Yoga.</p>
        </div>
        
        <div className="flex space-x-8">
            <a href="#" className="text-sm text-secondary hover:text-primary transition-colors">Instagram</a>
            <a href="#" className="text-sm text-secondary hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="text-sm text-secondary hover:text-primary transition-colors">Contact</a>
        </div>

        <div className="text-center md:text-right text-xs text-secondary opacity-50">
            <p>&copy; 2024 MGY Inc.</p>
            <p>Designed with Intention.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;