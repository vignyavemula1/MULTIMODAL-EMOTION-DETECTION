import { useState } from 'react';
import { Play, Pause, Save } from 'lucide-react';
import AudioRecorder from '../components/AudioAnalysis/AudioRecorder';
import AudioVisualizer from '../components/AudioAnalysis/AudioVisualizer';
import EmotionChart from '../components/Dashboard/EmotionChart';
import EmotionDetector from '../components/FacialRecognition/EmotionDetector';
import { EmotionScores } from '../types/emotion';

export default function AudioAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentEmotions, setCurrentEmotions] = useState<EmotionScores | undefined>();

  const handleEmotionDetected = (emotions: EmotionScores) => {
    setCurrentEmotions(emotions);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Audio Emotion Analysis</h2>
          <p className="text-slate-400">
            Speech emotion recognition using prosodic features and deep learning
          </p>
        </div>
        <button
          onClick={() => setIsAnalyzing(!isAnalyzing)}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            isAnalyzing
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/50'
          }`}
        >
          {isAnalyzing ? (
            <>
              <Pause className="h-5 w-5" />
              Disable Analysis
            </>
          ) : (
            <>
              <Play className="h-5 w-5" />
              Enable Analysis
            </>
          )}
        </button>
      </div>

      <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="bg-purple-500 rounded-full p-1">
            <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="text-purple-400 font-medium mb-1">LSTM + Attention Model</h4>
            <p className="text-slate-400 text-sm">
              This module analyzes prosodic features including pitch, energy, and MFCCs using bidirectional LSTM
              with attention mechanism. Trained on RAVDESS, SAVEE, and EmoDB datasets with 94.2% accuracy.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AudioRecorder onEmotionDetected={handleEmotionDetected} isAnalyzing={isAnalyzing} />
        </div>
        <div>
          <EmotionDetector currentEmotions={currentEmotions} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AudioVisualizer emotions={currentEmotions} />
        {currentEmotions && (
          <EmotionChart emotions={currentEmotions} title="Audio Emotion Scores" />
        )}
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Model Architecture</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Input Features</p>
            <p className="text-white font-bold">40 MFCCs</p>
          </div>
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">LSTM Layers</p>
            <p className="text-white font-bold">3 Bi-LSTM</p>
          </div>
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Attention</p>
            <p className="text-white font-bold">Self-Attention</p>
          </div>
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Parameters</p>
            <p className="text-white font-bold">1.8M</p>
          </div>
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Output</p>
            <p className="text-white font-bold">7 Classes</p>
          </div>
        </div>
      </div>
    </div>
  );
}
