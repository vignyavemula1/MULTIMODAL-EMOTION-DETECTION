export type EmotionType = 'happy' | 'sad' | 'angry' | 'surprised' | 'fear' | 'disgust' | 'neutral';

export type ModalityType = 'facial' | 'audio' | 'text' | 'multimodal';

export interface EmotionScores {
  happy: number;
  sad: number;
  angry: number;
  surprised: number;
  fear: number;
  disgust: number;
  neutral: number;
}

export interface FacialEmotionData {
  id: string;
  timestamp: Date;
  emotions: EmotionScores;
  dominantEmotion: EmotionType;
  confidence: number;
  faceLandmarks?: any;
}

export interface AudioEmotionData {
  id: string;
  timestamp: Date;
  emotions: EmotionScores;
  dominantEmotion: EmotionType;
  confidence: number;
  audioFeatures?: {
    pitch?: number;
    tone?: string;
    intensity?: number;
  };
  duration?: number;
}

export interface TextEmotionData {
  id: string;
  timestamp: Date;
  text: string;
  emotions: EmotionScores;
  dominantEmotion: EmotionType;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
  wordCount?: number;
}

export interface MultimodalData {
  id: string;
  timestamp: Date;
  fusedEmotions: EmotionScores;
  dominantEmotion: EmotionType;
  confidence: number;
  sources: {
    facial?: FacialEmotionData;
    audio?: AudioEmotionData;
    text?: TextEmotionData;
  };
}

export interface AnalyticsData {
  date: string;
  emotionDistribution: EmotionScores;
  totalSessions: number;
  averageConfidence: number;
  moodTrend: 'improving' | 'stable' | 'declining';
}
