import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Upload, Image as ImageIcon, CheckCircle2, ChevronLeft, Wand2, Info } from 'lucide-react';

interface FormScreenProps {
  initialName: string;
  initialEnhance: boolean;
  error: string | null;
  onGenerate: (name: string, photo: string, mimeType: string, enhance: boolean) => void;
  onBack: () => void;
}

export function FormScreen({ initialName, initialEnhance, error, onGenerate, onBack }: FormScreenProps) {
  const [name, setName] = useState(initialName);
  const [photo, setPhoto] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string | null>(null);
  const [enhance, setEnhance] = useState(initialEnhance);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
        setMimeType(file.type);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && photo && mimeType) {
      onGenerate(name, photo, mimeType, enhance);
    }
  };
  
  return (
    <div className="min-h-[100dvh] bg-zinc-950 py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors"
        >
          <ChevronLeft size={20} />
          <span>Back</span>
        </button>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl"
        >
          <h2 className="text-3xl font-bold text-white mb-8 uppercase italic tracking-tight" style={{ fontFamily: "'Impact', sans-serif" }}>
            Craft Your <span className="text-red-500">Hero</span>
          </h2>
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl mb-8 text-sm">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name Input */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-zinc-300 uppercase tracking-wider">
                1. Enter Your Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul"
                  maxLength={15}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-5 py-4 text-white text-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all font-bold"
                  required
                />
                {/* Live Preview Hint */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm italic font-serif pointer-events-none">
                  Appears on bottle
                </div>
              </div>
            </div>
            
            {/* Photo Upload */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-zinc-300 uppercase tracking-wider">
                2. Upload Your Photo
              </label>
              <p className="text-xs text-zinc-500 mb-2">Full-body or half-body photo works best.</p>
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                  photo ? 'border-red-500 bg-red-500/5' : 'border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800/50'
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
                
                {photo ? (
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-zinc-800 mb-4">
                      <img src={photo} alt="Upload preview" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center gap-2 text-red-400 font-medium">
                      <CheckCircle2 size={18} />
                      <span>Photo selected</span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-2">Click to change</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-zinc-400">
                    <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                      <Upload size={24} />
                    </div>
                    <p className="font-medium text-zinc-300 mb-1">Click to upload or drag & drop</p>
                    <p className="text-xs text-zinc-500">JPG, PNG up to 10MB</p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Style Selection (Locked) */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-zinc-300 uppercase tracking-wider">
                3. Campaign Style
              </label>
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-pink-500 via-red-500 to-orange-500 flex items-center justify-center shrink-0">
                  <ImageIcon className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold">Holi Festival - Cinematic Hero</h4>
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-zinc-400">
                    <Info size={14} />
                    <span>Inspired by South Indian Superstar Energy (Yash)</span>
                  </div>
                </div>
                <div className="ml-auto">
                  <CheckCircle2 className="text-red-500" size={24} />
                </div>
              </div>
            </div>
            
            {/* Options */}
            <div className="pt-4 border-t border-zinc-800">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input 
                    type="checkbox" 
                    checked={enhance}
                    onChange={(e) => setEnhance(e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${
                    enhance ? 'bg-red-600 border-red-600' : 'bg-zinc-950 border-zinc-700 group-hover:border-zinc-500'
                  }`}>
                    {enhance && <CheckCircle2 size={16} className="text-white" />}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">Enhance pose automatically</span>
                    <Wand2 size={14} className="text-red-400" />
                  </div>
                  <p className="text-xs text-zinc-500">AI will adjust your posture for maximum heroic impact</p>
                </div>
              </label>
            </div>
            
            {/* Submit */}
            <button
              type="submit"
              disabled={!name || !photo}
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-bold uppercase tracking-wider py-5 rounded-xl transition-all active:scale-[0.98]"
            >
              Generate My Coke Hero Poster
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
