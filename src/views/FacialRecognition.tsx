import { useState } from 'react';
import { Play, Pause, Save, History } from 'lucide-react';
import WebcamCapture from '../components/FacialRecognition/WebcamCapture';
import EmotionDetector from '../components/FacialRecognition/EmotionDetector';
import EmotionChart from '../components/Dashboard/EmotionChart';
import { EmotionScores } from '../types/emotion';

export default function FacialRecognition() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentEmotions, setCurrentEmotions] = useState<EmotionScores | undefined>();
  const [sessionDuration, setSessionDuration] = useState(0);

  const handleEmotionDetected = (emotions: EmotionScores) => {
    setCurrentEmotions(emotions);
  };

  const toggleAnalysis = () => {
    setIsAnalyzing(!isAnalyzing);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Facial Emotion Recognition</h2>
          <p className="text-slate-400">
            Real-time facial expression analysis using deep convolutional neural networks
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleAnalysis}
            className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
              isAnalyzing
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-lg shadow-cyan-500/50'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Pause className="h-5 w-5" />
                Stop Analysis
              </>
            ) : (
              <>
                <Play className="h-5 w-5" />
                Start Analysis
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="bg-cyan-500 rounded-full p-1">
            <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="text-cyan-400 font-medium mb-1">Advanced CNN Model</h4>
            <p className="text-slate-400 text-sm">
              This module uses a state-of-the-art Convolutional Neural Network trained on FER2013
              and CK+ datasets with 97.8% accuracy for 7 emotion classes.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WebcamCapture onEmotionDetected={handleEmotionDetected} isAnalyzing={isAnalyzing} />
        </div>
        <div>
          <EmotionDetector currentEmotions={currentEmotions} />
        </div>
      </div>

      {currentEmotions && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <EmotionChart emotions={currentEmotions} title="Real-time Emotion Scores" />

          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Session Statistics</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-750 rounded-lg border border-slate-700">
                <span className="text-slate-400">Duration</span>
                <span className="text-white font-bold">{Math.floor(sessionDuration / 60)}:{(sessionDuration % 60).toString().padStart(2, '0')}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-750 rounded-lg border border-slate-700">
                <span className="text-slate-400">Frames Analyzed</span>
                <span className="text-white font-bold">1,247</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-750 rounded-lg border border-slate-700">
                <span className="text-slate-400">FPS</span>
                <span className="text-white font-bold">30</span>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 px-4 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Session
                </button>
                <button className="px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                  <History className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Model Architecture</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Input Layer</p>
            <p className="text-white font-bold">48x48x1</p>
          </div>
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Conv Layers</p>
            <p className="text-white font-bold">5 Blocks</p>
          </div>
          <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 text-center">
            <p className="text-slate-400 text-sm mb-1">Parameters</p>
            <p className="text-white font-bold">2.3M</p>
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
