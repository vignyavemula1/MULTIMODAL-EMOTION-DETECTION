import { useState, useEffect } from 'react';
import { Smile, Frown, Angry, AlertCircle, Meh, Zap } from 'lucide-react';
import { EmotionScores, EmotionType } from '../../types/emotion';

interface EmotionDetectorProps {
  currentEmotions?: EmotionScores;
}

const emotionIcons: Record<EmotionType, any> = {
  happy: Smile,
  sad: Frown,
  angry: Angry,
  surprised: Zap,
  fear: AlertCircle,
  disgust: AlertCircle,
  neutral: Meh,
};

export default function EmotionDetector({ currentEmotions }: EmotionDetectorProps) {
  const [dominantEmotion, setDominantEmotion] = useState<EmotionType>('neutral');
  const [confidence, setConfidence] = useState(0);

  useEffect(() => {
    if (currentEmotions) {
      const entries = Object.entries(currentEmotions) as [EmotionType, number][];
      const [emotion, score] = entries.reduce((max, entry) =>
        entry[1] > max[1] ? entry : max
      );
      setDominantEmotion(emotion);
      setConfidence(score * 100);
    }
  }, [currentEmotions]);

  const DominantIcon = emotionIcons[dominantEmotion];

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-6">Current Detection</h3>

      <div className="flex items-center justify-center mb-8">
        <div className="relative">
          <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-2xl" />
          <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 p-8 rounded-full">
            <DominantIcon className="h-20 w-20 text-white" />
          </div>
        </div>
      </div>

      <div className="text-center mb-6">
        <h4 className="text-3xl font-bold text-white capitalize mb-2">{dominantEmotion}</h4>
        <p className="text-slate-400">Detected Emotion</p>
      </div>

      <div className="bg-slate-750 rounded-lg p-4 border border-slate-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-400 text-sm">Confidence</span>
          <span className="text-white font-bold">{confidence.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>

      {currentEmotions && (
        <div className="mt-6 space-y-3">
          <p className="text-slate-400 text-sm font-medium">All Emotions:</p>
          {(Object.entries(currentEmotions) as [EmotionType, number][]).map(([emotion, value]) => {
            const Icon = emotionIcons[emotion];
            return (
              <div key={emotion} className="flex items-center gap-3">
                <Icon className="h-4 w-4 text-slate-500" />
                <span className="text-slate-300 text-sm capitalize flex-1">{emotion}</span>
                <span className="text-slate-400 text-sm">{(value * 100).toFixed(1)}%</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
