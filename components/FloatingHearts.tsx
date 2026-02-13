import React, { useEffect, useState } from 'react';

// Simple lightweight particle system
interface HeartParticle {
  id: number;
  left: number;
  animationDuration: number;
  opacity: number;
  scale: number;
}

export const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  useEffect(() => {
    // Generate static hearts on mount to avoid re-render flicker
    const newHearts: HeartParticle[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // percentage
      animationDuration: 10 + Math.random() * 20, // seconds
      opacity: 0.1 + Math.random() * 0.3,
      scale: 0.5 + Math.random() * 0.5
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute text-rose-200 animate-float"
          style={{
            left: `${h.left}%`,
            bottom: '-20px',
            animationDuration: `${h.animationDuration}s`,
            opacity: h.opacity,
            transform: `scale(${h.scale})`,
            fontSize: '24px'
          }}
        >
          ❤
        </div>
      ))}
    </div>
  );
};