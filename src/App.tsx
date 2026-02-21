/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { EntryScreen } from './components/EntryScreen';
import { FormScreen } from './components/FormScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultScreen } from './components/ResultScreen';
import { ApiKeyPrompt } from './components/ApiKeyPrompt';
import { AppState } from './types';
import { generatePoster } from './services/geminiService';

export default function App() {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [state, setState] = useState<AppState>({
    step: 'entry',
    userName: '',
    userPhoto: null,
    userPhotoMimeType: null,
    enhancePose: true,
    generatedImageUrl: null,
    error: null,
  });
  
  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const has = await window.aistudio.hasSelectedApiKey();
        setHasKey(has);
      } else {
        // Fallback for local dev if needed, or assume true if not available
        setHasKey(true);
      }
    };
    checkKey();
  }, []);
  
  if (hasKey === false) {
    return <ApiKeyPrompt onKeySelected={() => setHasKey(true)} />;
  }
  
  if (hasKey === null) {
    return <div className="min-h-[100dvh] bg-zinc-950 flex items-center justify-center text-white">Loading...</div>;
  }
  
  const handleGenerate = async (name: string, photo: string, mimeType: string, enhance: boolean) => {
    setState(s => ({ ...s, step: 'loading', userName: name, userPhoto: photo, userPhotoMimeType: mimeType, enhancePose: enhance, error: null }));
    try {
      const imageUrl = await generatePoster(name, photo, mimeType, enhance);
      setState(s => ({ ...s, step: 'result', generatedImageUrl: imageUrl }));
    } catch (err: any) {
      setState(s => ({ ...s, step: 'form', error: err.message || 'Failed to generate poster' }));
    }
  };
  
  return (
    <div className="min-h-[100dvh] bg-zinc-950 text-zinc-50 font-sans selection:bg-red-500/30">
      {state.step === 'entry' && <EntryScreen onNext={() => setState(s => ({ ...s, step: 'form' }))} />}
      {state.step === 'form' && <FormScreen 
        initialName={state.userName} 
        initialEnhance={state.enhancePose}
        error={state.error}
        onGenerate={handleGenerate} 
        onBack={() => setState(s => ({ ...s, step: 'entry' }))}
      />}
      {state.step === 'loading' && <LoadingScreen />}
      {state.step === 'result' && <ResultScreen 
        imageUrl={state.generatedImageUrl!} 
        onRestart={() => setState(s => ({ ...s, step: 'entry', generatedImageUrl: null, userPhoto: null }))} 
      />}
    </div>
  );
}
