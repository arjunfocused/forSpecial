import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { OurStory } from './components/OurStory';
import { TheLittleThings } from './components/TheLittleThings';
import { Gallery } from './components/Gallery';
import { Letter } from './components/Letter';
import { FutureDreams } from './components/FutureDreams';
import { MusicPlayer } from './components/MusicPlayer';
import { FloatingHearts } from './components/FloatingHearts';

export default function App() {
  const [showContent, setShowContent] = useState(false);

  // Simple entrance animation trigger
  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`min-h-screen text-stone-800 font-sans transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
      <FloatingHearts />
      
      <main className="relative z-10">
        <Hero />
        <OurStory />
        <TheLittleThings />
        <Gallery />
        <Letter />
        <FutureDreams />
      </main>

      <MusicPlayer />
      
      <footer className="py-8 text-center text-stone-500 text-sm bg-rose-50 border-t border-rose-100">
        <p className="font-serif italic">Made with love, across the miles.</p>
        <p className="mt-2 text-xs opacity-60">India &bull; Pakistan</p>
      </footer>
    </div>
  );
}