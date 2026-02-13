import React from 'react';
import { Heart } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/42/1920/1080" 
          alt="Atmospheric coffee shop" 
          className="w-full h-full object-cover filter blur-[2px] opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-rose-900/40 via-rose-900/20 to-rose-50/90"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-6 flex justify-center">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full border border-white/30 animate-pulse-slow">
            <Heart className="w-8 h-8 text-rose-100 fill-rose-100/50" />
          </div>
        </div>
        
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight drop-shadow-lg">
          Distance Means <br/> So Little
        </h1>
        
        <p className="font-sans text-rose-100 text-lg md:text-2xl font-light tracking-wide drop-shadow-md mb-8">
          When someone means so much.
        </p>

        <div className="flex items-center justify-center gap-4 text-white/90 font-serif italic text-xl">
          <span>India</span>
          <span className="w-16 h-[1px] bg-white/60 relative">
            <Heart className="w-4 h-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 fill-white" />
          </span>
          <span>Pakistan</span>
        </div>
        
        <div className="mt-12 animate-bounce">
          <svg className="w-6 h-6 text-white mx-auto opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};