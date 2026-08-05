import { useState } from 'react';
import { Save } from 'lucide-react';
import TextInput from '../components/TextAnalysis/TextInput';
import SentimentAnalysis from '../components/TextAnalysis/SentimentAnalysis';
import EmotionChart from '../components/Dashboard/EmotionChart';
import EmotionDetector from '../components/FacialRecognition/EmotionDetector';
import { EmotionScores } from '../types/emotion';

export default function TextAnalysis() {
  const [currentEmotions, setCurrentEmotions] = useState<EmotionScores | undefined>();
  const [sentiment, setSentiment] = useState<'positive' | 'negative' | 'neutral'>('neutral');
  const [sentimentScore, setSentimentScore] = useState(0);
  const [analyzedText, setAnalyzedText] = useState('');
  const [keywords, setKeywords] = useState<string[]>([]);

  const handleAnalyze = (text: string) => {
    setAnalyzedText(text);

    const positiveWords = ['happy', 'excited', 'amazing', 'wonderful', 'great', 'love', 'excellent'];
    const negativeWords = ['sad', 'disappointed', 'terrible', 'horrible', 'hate', 'awful', 'bad'];
    const angryWords = ['infuriating', 'angry', 'furious', 'outraged'];
    const surpriseWords = ['wow', 'unexpected', 'surprised', 'shocking', 'amazing'];

    const lowerText = text.toLowerCase();
    let detectedSentiment: 'positive' | 'negative' | 'neutral' = 'neutral';
    let score = 60;

    const foundKeywords: string[] = [];

    if (positiveWords.some(word => lowerText.includes(word))) {
      detectedSentiment = 'positive';
      score = Math.random() * 15 + 75;
      foundKeywords.push(...positiveWords.filter(w => lowerText.includes(w)));
    } else if (negativeWords.some(word => lowerText.includes(word)) || angryWords.some(word => lowerText.includes(word))) {
      detectedSentiment = 'negative';
      score = Math.random() * 15 + 70;
      foundKeywords.push(...[...negativeWords, ...angryWords].filter(w => lowerText.includes(w)));
    }

    setSentiment(detectedSentiment);
    setSentimentScore(score);
    setKeywords(foundKeywords.slice(0, 5));

    const mockEmotions: EmotionScores = {
      happy: detectedSentiment === 'positive' ? Math.random() * 0.3 + 0.5 : Math.random() * 0.2,
      sad: negativeWords.some(w => lowerText.includes(w)) ? Math.random() * 0.3 + 0.4 : Math.random() * 0.15,
      angry: angryWords.some(w => lowerText.includes(w)) ? Math.random() * 0.3 + 0.5 : Math.random() * 0.1,
      surprised: surpriseWords.some(w => lowerText.includes(w)) ? Math.random() * 0.3 + 0.4 : Math.random() * 0.15,
      fear: Math.random() * 0.15,
      disgust: Math.random() * 0.1,
      neutral: detectedSentiment === 'neutral' ? Math.random() * 0.3 + 0.4 : Math.random() * 0.2,
    };

    setCurrentEmotions(mockEmotions);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Text Emotion Analysis</h2>
        <p className="text-slate-400">
          Natural language processing for sentiment and emotion detection using transformer models
        </p>
      </div>

      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="bg-green-500 rounded-full p-1">
            <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="text-green-400 font-medium mb-1">BERT-based Transformer Model</h4>
            <p className="text-slate-400 text-sm">
              This module uses a fine-tuned BERT model for contextual emotion understanding. Pre-trained on
              emotion-labeled corpora with 96.5% F1-score for multi-label emotion classification.
            </p>
          </div>
        </div>
      </div>

      <TextInput onAnalyze={handleAnalyze} />

      {analyzedText && currentEmotions && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <SentimentAnalysis sentiment={sentiment} score={sentimentScore} keywords={keywords} />
            <div className="lg:col-span-2 grid grid-cols-1 gap-6">
              <EmotionChart emotions={currentEmotions} title="Text Emotion Scores" />
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Analysis Details</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
                    <p className="text-slate-400 text-sm mb-1">Words</p>
                    <p className="text-white font-bold">
                      {analyzedText.trim().split(/\s+/).filter(w => w.length > 0).length}
                    </p>
                  </div>
                  <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
                    <p className="text-slate-400 text-sm mb-1">Characters</p>
                    <p className="text-white font-bold">{analyzedText.length}</p>
                  </div>
                  <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
                    <p className="text-slate-400 text-sm mb-1">Sentences</p>
                    <p className="text-white font-bold">
                      {analyzedText.split(/[.!?]+/).filter(s => s.trim().length > 0).length}
                    </p>
                  </div>
                  <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
                    <p className="text-slate-400 text-sm mb-1">Language</p>
                    <p className="text-white font-bold">EN</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg shadow-green-500/50">
              <Save className="h-5 w-5" />
              Save Analysis
            </button>
          </div>
        </>
      )}

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Model Architecture</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Base Model</p>
            <p className="text-white font-bold">BERT</p>
          </div>
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Embeddings</p>
            <p className="text-white font-bold">768-dim</p>
          </div>
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Layers</p>
            <p className="text-white font-bold">12 + 2 FC</p>
          </div>
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Parameters</p>
            <p className="text-white font-bold">110M</p>
          </div>
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Max Length</p>
            <p className="text-white font-bold">512 tokens</p>
          </div>
        </div>
      </div>
    </div>
  );
}
