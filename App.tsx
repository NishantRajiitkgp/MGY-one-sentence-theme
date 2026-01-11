import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Calm from './components/modules/Calm';
import Focus from './components/modules/Focus';
import Heal from './components/modules/Heal';
import Discipline from './components/modules/Discipline';
import Self from './components/modules/Self';
import SentenceBuilder from './components/SentenceBuilder';
import Guides from './components/Guides';
import Membership from './components/Membership';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { ModuleType } from './types';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.CALM);
  const [showStickyNav, setShowStickyNav] = useState(false);

  // Handle scroll to determine active section and sticky nav visibility
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.8;
      setShowStickyNav(window.scrollY > heroHeight);

      // Determine active section based on scroll position
      const sections = Object.values(ModuleType);
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
            setActiveModule(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToModule = (module: ModuleType) => {
    const element = document.getElementById(module);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: ModuleType.CALM, label: 'Calm' },
    { id: ModuleType.FOCUS, label: 'Focus' },
    { id: ModuleType.HEAL, label: 'Heal' },
    { id: ModuleType.DISCIPLINE, label: 'Discipline' },
    { id: ModuleType.SELF, label: 'Self' },
  ];

  return (
    <div className="bg-background min-h-screen text-primary selection:bg-accent/20">
      <Navbar />
      
      {/* Hero Section */}
      <Hero onKeywordClick={scrollToModule} />

      {/* Main Content Area with Sticky Navigation */}
      <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row">
        
        {/* Sticky Sidebar Navigation (The Sentence Break) */}
        <aside className="hidden md:block w-48 lg:w-64 fixed left-0 top-0 h-screen pointer-events-none z-20">
             <AnimatePresence>
                {showStickyNav && (
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="h-full flex flex-col justify-center pl-8 lg:pl-16 pointer-events-auto"
                    >
                        <div className="space-y-6 border-l border-divider pl-6">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToModule(item.id)}
                                    className={`block text-left font-serif text-2xl transition-all duration-300 ${
                                        activeModule === item.id 
                                        ? 'text-accent translate-x-2 scale-110' 
                                        : 'text-secondary/50 hover:text-primary'
                                    }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
             </AnimatePresence>
        </aside>

        {/* Product Modules */}
        <main className="flex-1 md:pl-48 lg:pl-64 px-6 pb-32">
            <section id={ModuleType.CALM} className="py-24 border-b border-divider/50">
                <Calm />
            </section>
            <section id={ModuleType.FOCUS} className="py-24 border-b border-divider/50">
                <Focus />
            </section>
            <section id={ModuleType.HEAL} className="py-24 border-b border-divider/50">
                <Heal />
            </section>
            <section id={ModuleType.DISCIPLINE} className="py-24 border-b border-divider/50">
                <Discipline />
            </section>
            <section id={ModuleType.SELF} className="py-24">
                <Self />
            </section>
        </main>
      </div>

      <SentenceBuilder />
      <Guides />
      <Testimonials />
      <Membership />
      <Footer />
    </div>
  );
};

export default App;