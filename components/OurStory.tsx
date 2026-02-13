import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Instagram, MapPin } from 'lucide-react';

export const OurStory: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-rose-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-rose-900 mb-4">Our Story</h2>
            <div className="w-24 h-1 bg-rose-300 mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal delay={200}>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-rose-100 relative">
              <div className="absolute -top-4 -left-4 bg-rose-500 text-white p-3 rounded-xl shadow-lg transform -rotate-6">
                <Instagram size={24} />
              </div>
              <p className="font-serif text-xl text-rose-800 mb-4 italic">
                "It started with a simple follow..."
              </p>
              <p className="text-stone-600 leading-relaxed mb-4">
                We met on Instagram, worlds apart yet instantly connected. From liking photos to late-night texts, what started as a digital connection blossomed into something real. 
              </p>
              <p className="text-stone-600 leading-relaxed">
                You loved my photography, and I fell for the way you see the world. Your edits brought new life to my pictures, just as you brought new color into my life.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl group">
               {/* Concept: A split map visualization using placeholder images */}
               <img 
                 src="https://picsum.photos/id/164/800/800" 
                 alt="Border Landscape" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-6 text-center">
                  <div className="flex gap-8 text-white items-center mb-4">
                    <div className="flex flex-col items-center">
                      <MapPin className="mb-2 text-rose-400" />
                      <span className="font-serif text-xl">India</span>
                    </div>
                    <div className="h-px w-20 bg-rose-400/50"></div>
                    <div className="flex flex-col items-center">
                      <MapPin className="mb-2 text-rose-400" />
                      <span className="font-serif text-xl">Pakistan</span>
                    </div>
                  </div>
                  <p className="text-rose-50 font-sans text-sm tracking-wide leading-relaxed">
                    Two faiths, two countries, one heart. <br/>
                    Our love proves that boundaries are only on maps.
                  </p>
               </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};