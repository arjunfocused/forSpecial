import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Camera, Moon, MessageCircle, Smile } from 'lucide-react';

const things = [
  {
    icon: <Camera className="w-6 h-6 text-rose-600" />,
    title: "Your Artistic Eye",
    text: "The way you edit my photos and turn them into masterpieces. You see beauty I miss."
  },
  {
    icon: <MessageCircle className="w-6 h-6 text-rose-600" />,
    title: "Our Late Chats",
    text: "Those quiet moments at night when the world sleeps but we are just waking up to each other."
  },
  {
    icon: <Smile className="w-6 h-6 text-rose-600" />,
    title: "Your Patience",
    text: "Navigating distance isn't easy, but your grace and understanding make it worth every mile."
  },
  {
    icon: <Moon className="w-6 h-6 text-rose-600" />,
    title: "Our Shared Faith",
    text: "Not in religion, but in us. The respect we hold for each other's beliefs binds us stronger."
  }
];

export const TheLittleThings: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-center font-serif text-4xl md:text-5xl text-rose-900 mb-16">
            The Little Things
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {things.map((item, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="bg-rose-50/50 p-6 rounded-xl hover:bg-rose-50 transition-colors duration-300 border border-transparent hover:border-rose-100 h-full">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-sm mb-4">
                  {item.icon}
                </div>
                <h3 className="font-serif text-xl text-rose-900 mb-2">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};