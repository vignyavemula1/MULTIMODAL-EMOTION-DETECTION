import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface EmotionData {
  happy: number;
  sad: number;
  angry: number;
  surprised: number;
  fear: number;
  disgust: number;
  neutral: number;
}

export interface EmotionResult {
  id: string;
  timestamp: string;
  emotions: EmotionData;
  dominantEmotion: string;
  confidenceScore: number;
}

export interface Session {
  id: string;
  sessionName: string;
  sessionType: 'facial' | 'audio' | 'text' | 'multimodal';
  startedAt: string;
  endedAt?: string;
  status: 'active' | 'completed' | 'failed';
}
