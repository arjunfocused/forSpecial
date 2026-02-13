import React, { useState, useRef } from 'react';
import { Music, Pause, Play } from 'lucide-react';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed interaction required", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
       <audio ref={audioRef} loop>
         {/* Using a placeholder nature sound as specific songs require license */}
         <source src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3" type="audio/mpeg" />
       </audio>
       
       <button 
         onClick={togglePlay}
         className={`p-4 rounded-full shadow-lg transition-all duration-300 flex items-center gap-2 ${
           isPlaying 
             ? 'bg-rose-500 text-white shadow-rose-500/40 rotate-180' 
             : 'bg-white text-rose-900 hover:bg-rose-50'
         }`}
         aria-label="Toggle music"
       >
         {isPlaying ? <Pause size={20} /> : <Music size={20} />}
       </button>
    </div>
  );
};