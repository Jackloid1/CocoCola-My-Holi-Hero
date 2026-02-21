import React from 'react';
import { motion } from 'motion/react';
import { Download, Share2, Printer, RotateCcw, Award, ChevronLeft } from 'lucide-react';

export function ResultScreen({ imageUrl, onRestart }: { imageUrl: string, onRestart: () => void }) {
  
  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = 'My_Coke_Holi_Hero.png';
    a.target = '_blank'; // Better Safari compatibility
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };
  
  return (
    <div className="min-h-[100dvh] bg-zinc-950 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Poster Display */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full lg:w-1/2 shrink-0"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(244,0,9,0.2)] border border-zinc-800 bg-zinc-900 aspect-[3/4]">
              <img 
                src={imageUrl} 
                alt="Coke Holi Hero Poster" 
                className="w-full h-full object-cover"
              />
              {/* Watermark */}
              <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md px-3 py-2 rounded-lg border border-white/10 flex items-center gap-2">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg" alt="Coca-Cola" className="h-4 drop-shadow-[0_0_2px_rgba(255,255,255,0.5)]" />
                <span className="w-1 h-1 rounded-full bg-red-500"></span>
                <span className="text-zinc-300 text-[10px] uppercase tracking-wider">Holi 2026</span>
              </div>
            </div>
          </motion.div>
          
          {/* Actions & Viral Loop */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-1/2 space-y-8"
          >
            <div>
              <h2 className="text-4xl font-black text-white mb-4 uppercase italic tracking-tight" style={{ fontFamily: "'Impact', sans-serif" }}>
                You Are The <span className="text-red-500">Hero</span>
              </h2>
              <p className="text-zinc-400 text-lg">
                Your cinematic Holi poster is ready. Share it with the world and spread the colors!
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={handleDownload}
                className="flex items-center justify-center gap-2 bg-white text-black hover:bg-zinc-200 font-bold py-4 px-6 rounded-xl transition-colors"
              >
                <Download size={20} />
                <span>Download 4K</span>
              </button>
              <button className="flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-white font-bold py-4 px-6 rounded-xl transition-colors">
                <Share2 size={20} />
                <span>Share to Story</span>
              </button>
              <button className="flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-white font-bold py-4 px-6 rounded-xl transition-colors">
                <Printer size={20} />
                <span>Print Version</span>
              </button>
              <button 
                onClick={onRestart}
                className="flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-zinc-400 hover:text-white font-bold py-4 px-6 rounded-xl transition-colors"
              >
                <RotateCcw size={20} />
                <span>Create Another</span>
              </button>
            </div>
            
            {/* Viral Loop Banner */}
            <div className="bg-gradient-to-br from-red-900/40 to-pink-900/40 border border-red-500/30 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/20 rounded-full filter blur-[40px]"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center">
                    <Award size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Unlock Animated Reel</h3>
                </div>
                <p className="text-zinc-300 text-sm mb-4">
                  Create posters for 3 friends to unlock an exclusive animated Holi reel featuring all of you! Best posters get featured on Coke's official page.
                </p>
                <button 
                  onClick={onRestart}
                  className="text-sm font-bold text-red-400 hover:text-red-300 uppercase tracking-wider flex items-center gap-1"
                >
                  Start Challenge <ChevronLeft className="rotate-180" size={16} />
                </button>
              </div>
            </div>
            
          </motion.div>
        </div>
        
      </div>
    </div>
  );
}
