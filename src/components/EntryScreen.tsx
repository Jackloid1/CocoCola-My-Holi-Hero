import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

export function EntryScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-zinc-950">
      {/* Background Holi Colors Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600 rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 flex flex-col items-center"
        >
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg" 
            alt="Coca-Cola" 
            className="h-16 md:h-20 mb-6 drop-shadow-[0_0_15px_rgba(244,0,9,0.5)]" 
          />
          <h2 className="text-red-500 font-bold tracking-widest uppercase text-sm mb-4">Rangon ke saath, Coke ke saath</h2>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter uppercase italic" style={{ fontFamily: "'Impact', sans-serif" }}>
            My Coke<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-orange-500">
              Holi Hero
            </span>
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-xl text-zinc-300 mb-12 max-w-md"
        >
          Star in your own cinematic Holi poster with South Indian superstar energy.
        </motion.p>
        
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          onClick={onNext}
          className="group relative inline-flex items-center justify-center gap-3 bg-red-600 text-white px-8 py-5 rounded-full text-lg font-bold uppercase tracking-wide overflow-hidden transition-transform hover:scale-105 active:scale-95"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          <Sparkles size={20} className="relative z-10" />
          <span className="relative z-10">Create Your Poster</span>
          <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </div>
  );
}
