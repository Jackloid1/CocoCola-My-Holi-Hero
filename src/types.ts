declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export interface AppState {
  step: 'entry' | 'form' | 'loading' | 'result';
  userName: string;
  userPhoto: string | null;
  userPhotoMimeType: string | null;
  enhancePose: boolean;
  generatedImageUrl: string | null;
  error: string | null;
}
