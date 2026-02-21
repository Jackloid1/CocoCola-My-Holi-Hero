import React from 'react';
import { motion } from 'motion/react';

export function LoadingScreen() {
  return (
    <div className="min-h-[100dvh] bg-zinc-950 flex flex-col items-center justify-center overflow-hidden relative">
      {/* Floating Gulal Animation */}
      <div className="absolute inset-0 pointer-events-none opacity-60">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 rounded-full filter blur-[2px]"
            style={{
              backgroundColor: ['#ec4899', '#f97316', '#eab308', '#22c55e', '#ef4444'][i % 5],
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, -200],
              x: [0, Math.random() * 50 - 25, Math.random() * 100 - 50],
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 flex flex-col items-center">
        {/* Coke Bubble Loader */}
        <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
          <motion.div 
            className="absolute inset-0 border-4 border-zinc-800 rounded-full"
          />
          <motion.div 
            className="absolute inset-0 border-4 border-red-600 rounded-full border-t-transparent"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <div className="flex items-center justify-center w-20 h-20">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg" 
              alt="Coca-Cola" 
              className="w-full drop-shadow-[0_0_10px_rgba(244,0,9,0.5)]" 
            />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">Crafting Your Hero Poster...</h2>
        <p className="text-zinc-400 text-sm max-w-xs text-center">
          Applying cinematic lighting, adding Holi colors, and channeling superstar energy.
        </p>
        
        <div className="mt-8 text-xs font-mono text-zinc-600 uppercase tracking-widest">
          Estimated time: 8-12 seconds
        </div>
      </div>
    </div>
  );
}
