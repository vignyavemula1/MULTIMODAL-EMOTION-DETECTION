import { EmotionScores } from '../../types/emotion';

interface EmotionChartProps {
  emotions: EmotionScores;
  title?: string;
}

const emotionColors: Record<keyof EmotionScores, string> = {
  happy: 'bg-yellow-500',
  sad: 'bg-blue-500',
  angry: 'bg-red-500',
  surprised: 'bg-purple-500',
  fear: 'bg-orange-500',
  disgust: 'bg-green-500',
  neutral: 'bg-slate-500',
};

const emotionLabels: Record<keyof EmotionScores, string> = {
  happy: 'Happy',
  sad: 'Sad',
  angry: 'Angry',
  surprised: 'Surprised',
  fear: 'Fear',
  disgust: 'Disgust',
  neutral: 'Neutral',
};

export default function EmotionChart({ emotions, title = 'Emotion Distribution' }: EmotionChartProps) {
  const maxValue = Math.max(...Object.values(emotions));

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-6">{title}</h3>
      <div className="space-y-4">
        {(Object.keys(emotions) as Array<keyof EmotionScores>).map((emotion) => {
          const value = emotions[emotion];
          const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;

          return (
            <div key={emotion}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-300 capitalize">
                  {emotionLabels[emotion]}
                </span>
                <span className="text-sm font-bold text-white">{(value * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full ${emotionColors[emotion]} rounded-full transition-all duration-500 shadow-lg`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
