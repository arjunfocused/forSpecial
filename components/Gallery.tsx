import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { GalleryImage } from '../types';

const photos: GalleryImage[] = [
  { url: "https://picsum.photos/id/64/400/500", caption: "The edit you made of my travel pic", rotation: "rotate-2" },
  { url: "https://picsum.photos/id/129/400/500", caption: "Late night video calls", rotation: "-rotate-3" },
  { url: "https://picsum.photos/id/342/400/500", caption: "Sending virtual flowers", rotation: "rotate-6" },
  { url: "https://picsum.photos/id/435/400/500", caption: "Dreaming of meeting here", rotation: "-rotate-2" },
];

export const Gallery: React.FC = () => {
  return (
    <section className="py-24 bg-stone-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-center font-serif text-4xl md:text-5xl text-rose-900 mb-6">
            Our Memories
          </h2>
          <p className="text-center text-stone-500 mb-16 max-w-lg mx-auto">
            Screenshots, saved photos, and the art you create from my world.
          </p>
        </ScrollReveal>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12 relative">
           {photos.map((photo, index) => (
             <ScrollReveal key={index} delay={index * 150} className="w-full sm:w-64">
               <div className={`bg-white p-3 shadow-lg transform transition-transform duration-300 hover:scale-110 hover:z-10 hover:rotate-0 cursor-pointer ${photo.rotation}`}>
                 <div className="aspect-[4/5] overflow-hidden bg-stone-200 mb-3">
                   <img 
                     src={photo.url} 
                     alt={photo.caption}
                     className="w-full h-full object-cover filter sepia-[0.2]"
                   />
                 </div>
                 <div className="font-handwriting text-center text-stone-600 font-serif italic text-sm">
                   {photo.caption}
                 </div>
               </div>
             </ScrollReveal>
           ))}
        </div>
      </div>
    </section>
  );
};