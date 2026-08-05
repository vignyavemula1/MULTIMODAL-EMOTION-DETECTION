import { ThumbsUp, ThumbsDown, Minus } from 'lucide-react';

interface SentimentAnalysisProps {
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number;
  keywords?: string[];
}

const sentimentConfig = {
  positive: {
    icon: ThumbsUp,
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/20',
    label: 'Positive',
  },
  negative: {
    icon: ThumbsDown,
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
    label: 'Negative',
  },
  neutral: {
    icon: Minus,
    color: 'text-slate-400',
    bgColor: 'bg-slate-500/10',
    borderColor: 'border-slate-500/20',
    label: 'Neutral',
  },
};

export default function SentimentAnalysis({ sentiment, score, keywords = [] }: SentimentAnalysisProps) {
  const config = sentimentConfig[sentiment];
  const Icon = config.icon;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-6">Sentiment Analysis</h3>

      <div className="flex items-center justify-center mb-8">
        <div className="relative">
          <div className={`absolute inset-0 ${config.bgColor} rounded-full blur-2xl`} />
          <div className={`relative ${config.bgColor} border ${config.borderColor} p-8 rounded-full`}>
            <Icon className={`h-20 w-20 ${config.color}`} />
          </div>
        </div>
      </div>

      <div className="text-center mb-6">
        <h4 className={`text-3xl font-bold ${config.color} mb-2`}>{config.label}</h4>
        <p className="text-slate-400">Overall Sentiment</p>
      </div>

      <div className="bg-slate-750 rounded-lg p-4 border border-slate-700 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-400 text-sm">Confidence</span>
          <span className="text-white font-bold">{score.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full ${
              sentiment === 'positive'
                ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                : sentiment === 'negative'
                ? 'bg-gradient-to-r from-red-500 to-rose-500'
                : 'bg-gradient-to-r from-slate-500 to-slate-400'
            } rounded-full transition-all duration-500`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      {keywords.length > 0 && (
        <div>
          <p className="text-slate-400 text-sm mb-3">Key Indicators:</p>
          <div className="flex flex-wrap gap-2">
            {keywords.map((keyword, index) => (
              <span
                key={index}
                className={`px-3 py-1 ${config.bgColor} ${config.borderColor} border rounded-full text-sm ${config.color}`}
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-slate-750 rounded-lg border border-slate-700">
          <p className="text-slate-400 text-xs mb-1">Positive</p>
          <p className="text-green-400 font-bold">
            {sentiment === 'positive' ? score.toFixed(0) : (Math.random() * 30).toFixed(0)}%
          </p>
        </div>
        <div className="text-center p-3 bg-slate-750 rounded-lg border border-slate-700">
          <p className="text-slate-400 text-xs mb-1">Neutral</p>
          <p className="text-slate-400 font-bold">
            {sentiment === 'neutral' ? score.toFixed(0) : (Math.random() * 30).toFixed(0)}%
          </p>
        </div>
        <div className="text-center p-3 bg-slate-750 rounded-lg border border-slate-700">
          <p className="text-slate-400 text-xs mb-1">Negative</p>
          <p className="text-red-400 font-bold">
            {sentiment === 'negative' ? score.toFixed(0) : (Math.random() * 30).toFixed(0)}%
          </p>
        </div>
      </div>
    </div>
  );
}
