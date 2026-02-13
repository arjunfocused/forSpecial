import React, { useState } from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Mail, X } from 'lucide-react';

export const Letter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-32 bg-rose-900 text-rose-50 flex flex-col items-center justify-center relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <ScrollReveal>
        <div className="text-center mb-10 z-10 relative">
          <h2 className="font-serif text-4xl md:text-5xl mb-4">A Letter For You</h2>
          <p className="opacity-80 font-light">Some things are too deep for a text message.</p>
        </div>
      </ScrollReveal>

      <div className="relative z-10">
        {!isOpen ? (
          <button 
            onClick={() => setIsOpen(true)}
            className="group relative bg-rose-100 text-rose-900 px-8 py-4 rounded-full font-serif text-xl shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.5)] flex items-center gap-3"
          >
            <Mail className="w-6 h-6" />
            <span>Read My Heart</span>
          </button>
        ) : (
          <div className="bg-white text-stone-800 p-8 md:p-12 rounded-lg max-w-2xl shadow-2xl mx-4 animate-float relative">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-rose-600 transition-colors"
            >
              <X size={24} />
            </button>
            <div className="prose prose-rose max-w-none font-serif leading-relaxed">
              <h3 className="text-2xl text-rose-900 mb-6">My Dearest,</h3>
              <p className="mb-4">
                I often look at the map and trace the line between us. It looks far, but when we talk, you feel closer than anyone else.
              </p>
              <p className="mb-4">
                Thank you for accepting me as I am. Thank you for respecting my culture as I respect yours. In a world that often tries to divide, we found a way to unite.
              </p>
              <p className="mb-4">
                I cherish every photo you edit, every message you send, and every dream we share. You are my favorite notification and my most beautiful thought.
              </p>
              <p className="mb-6">
                Until the day I can say this in person,<br/>
                Happy Valentine's Day.
              </p>
              <p className="text-right font-bold text-rose-800 italic">
                — Yours, Always.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};