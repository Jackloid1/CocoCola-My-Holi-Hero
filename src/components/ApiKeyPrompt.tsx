import React from 'react';
import { Key, AlertCircle } from 'lucide-react';

export function ApiKeyPrompt({ onKeySelected }: { onKeySelected: () => void }) {
  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      // Assume success to mitigate race condition
      onKeySelected();
    }
  };

  return (
    <div className="min-h-[100dvh] bg-zinc-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Key size={32} />
        </div>
        <h1 className="text-2xl font-bold text-white mb-4">API Key Required</h1>
        <p className="text-zinc-400 mb-6 leading-relaxed">
          This experience uses high-quality 4K image generation which requires a paid Gemini API key.
        </p>
        <div className="bg-zinc-950 rounded-xl p-4 mb-8 text-left flex gap-3 border border-zinc-800/50">
          <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={18} />
          <p className="text-sm text-zinc-400">
            You must select an API key from a paid Google Cloud project. <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-red-400 hover:underline">Learn about billing</a>.
          </p>
        </div>
        <button
          onClick={handleSelectKey}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-6 rounded-xl transition-colors"
        >
          Select API Key
        </button>
      </div>
    </div>
  );
}
