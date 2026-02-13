import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Plane, Coffee, Star } from 'lucide-react';

export const FutureDreams: React.FC = () => {
  return (
    <section className="py-24 bg-white text-center">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="font-serif text-4xl text-rose-900 mb-12">One Day...</h2>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
          <ScrollReveal delay={100} className="flex flex-col items-center">
            <div className="bg-rose-100 p-4 rounded-full mb-4 text-rose-600">
              <Plane size={32} />
            </div>
            <p className="font-medium text-stone-700">No More Goodbyes</p>
            <p className="text-sm text-stone-500 mt-2 max-w-xs">Just a one-way ticket to see you.</p>
          </ScrollReveal>

          <ScrollReveal delay={200} className="flex flex-col items-center">
            <div className="bg-rose-100 p-4 rounded-full mb-4 text-rose-600">
              <Coffee size={32} />
            </div>
            <p className="font-medium text-stone-700">A Real Date</p>
            <p className="text-sm text-stone-500 mt-2 max-w-xs">Sitting across a table, not a screen.</p>
          </ScrollReveal>

          <ScrollReveal delay={300} className="flex flex-col items-center">
            <div className="bg-rose-100 p-4 rounded-full mb-4 text-rose-600">
              <Star size={32} />
            </div>
            <p className="font-medium text-stone-700">Under One Sky</p>
            <p className="text-sm text-stone-500 mt-2 max-w-xs">Watching the same stars, side by side.</p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};