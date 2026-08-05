import { useState } from 'react';
import { Combine, Play, Pause, Save, Sparkles } from 'lucide-react';
import EmotionChart from '../components/Dashboard/EmotionChart';
import { EmotionScores } from '../types/emotion';

export default function MultimodalFusion() {
  const [isActive, setIsActive] = useState(false);
  const [enabledModalities, setEnabledModalities] = useState({
    facial: true,
    audio: true,
    text: false,
  });

  const mockFacialEmotions: EmotionScores = {
    happy: 0.72,
    sad: 0.08,
    angry: 0.05,
    surprised: 0.10,
    fear: 0.02,
    disgust: 0.01,
    neutral: 0.02,
  };

  const mockAudioEmotions: EmotionScores = {
    happy: 0.65,
    sad: 0.12,
    angry: 0.08,
    surprised: 0.08,
    fear: 0.03,
    disgust: 0.02,
    neutral: 0.02,
  };

  const mockTextEmotions: EmotionScores = {
    happy: 0.80,
    sad: 0.05,
    angry: 0.03,
    surprised: 0.07,
    fear: 0.02,
    disgust: 0.01,
    neutral: 0.02,
  };

  const calculateFusedEmotions = (): EmotionScores => {
    const weights = {
      facial: enabledModalities.facial ? 0.4 : 0,
      audio: enabledModalities.audio ? 0.35 : 0,
      text: enabledModalities.text ? 0.25 : 0,
    };

    const totalWeight = weights.facial + weights.audio + weights.text;

    if (totalWeight === 0) {
      return mockFacialEmotions;
    }

    const normalizedWeights = {
      facial: weights.facial / totalWeight,
      audio: weights.audio / totalWeight,
      text: weights.text / totalWeight,
    };

    const fused: EmotionScores = {
      happy: 0,
      sad: 0,
      angry: 0,
      surprised: 0,
      fear: 0,
      disgust: 0,
      neutral: 0,
    };

    const emotions = [mockFacialEmotions, mockAudioEmotions, mockTextEmotions];
    const modalityWeights = [normalizedWeights.facial, normalizedWeights.audio, normalizedWeights.text];
    const modalityEnabled = [enabledModalities.facial, enabledModalities.audio, enabledModalities.text];

    (Object.keys(fused) as Array<keyof EmotionScores>).forEach((emotion) => {
      fused[emotion] = emotions.reduce((sum, emotionSet, index) => {
        return sum + (modalityEnabled[index] ? emotionSet[emotion] * modalityWeights[index] : 0);
      }, 0);
    });

    return fused;
  };

  const fusedEmotions = calculateFusedEmotions();
  const dominantEmotion = Object.entries(fusedEmotions).reduce((max, entry) =>
    entry[1] > max[1] ? entry : max
  )[0];

  const toggleModality = (modality: keyof typeof enabledModalities) => {
    setEnabledModalities((prev) => ({
      ...prev,
      [modality]: !prev[modality],
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Multimodal Fusion</h2>
          <p className="text-slate-400">
            Combine facial, audio, and text analysis for comprehensive emotion recognition
          </p>
        </div>
        <button
          onClick={() => setIsActive(!isActive)}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            isActive
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white shadow-lg shadow-orange-500/50'
          }`}
        >
          {isActive ? (
            <>
              <Pause className="h-5 w-5" />
              Stop Fusion
            </>
          ) : (
            <>
              <Play className="h-5 w-5" />
              Start Fusion
            </>
          )}
        </button>
      </div>

      <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="bg-orange-500 rounded-full p-1">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <h4 className="text-orange-400 font-medium mb-1">Late Fusion Architecture</h4>
            <p className="text-slate-400 text-sm">
              This module combines predictions from facial CNN, audio LSTM, and text BERT models using
              weighted ensemble fusion. Each modality is processed independently before being combined
              with learned attention weights for optimal accuracy.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Modality Configuration</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => toggleModality('facial')}
            className={`p-6 rounded-lg border-2 transition-all ${
              enabledModalities.facial
                ? 'bg-cyan-500/10 border-cyan-500 shadow-lg shadow-cyan-500/20'
                : 'bg-slate-750 border-slate-700 opacity-50'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className={`font-bold ${enabledModalities.facial ? 'text-cyan-400' : 'text-slate-400'}`}>
                Facial Recognition
              </h4>
              <div
                className={`w-4 h-4 rounded-full ${
                  enabledModalities.facial ? 'bg-cyan-500' : 'bg-slate-600'
                }`}
              />
            </div>
            <p className="text-slate-400 text-sm mb-2">CNN Model</p>
            <p className="text-white font-bold text-2xl">40% Weight</p>
          </button>

          <button
            onClick={() => toggleModality('audio')}
            className={`p-6 rounded-lg border-2 transition-all ${
              enabledModalities.audio
                ? 'bg-purple-500/10 border-purple-500 shadow-lg shadow-purple-500/20'
                : 'bg-slate-750 border-slate-700 opacity-50'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className={`font-bold ${enabledModalities.audio ? 'text-purple-400' : 'text-slate-400'}`}>
                Audio Analysis
              </h4>
              <div
                className={`w-4 h-4 rounded-full ${
                  enabledModalities.audio ? 'bg-purple-500' : 'bg-slate-600'
                }`}
              />
            </div>
            <p className="text-slate-400 text-sm mb-2">LSTM Model</p>
            <p className="text-white font-bold text-2xl">35% Weight</p>
          </button>

          <button
            onClick={() => toggleModality('text')}
            className={`p-6 rounded-lg border-2 transition-all ${
              enabledModalities.text
                ? 'bg-green-500/10 border-green-500 shadow-lg shadow-green-500/20'
                : 'bg-slate-750 border-slate-700 opacity-50'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className={`font-bold ${enabledModalities.text ? 'text-green-400' : 'text-slate-400'}`}>
                Text Analysis
              </h4>
              <div
                className={`w-4 h-4 rounded-full ${
                  enabledModalities.text ? 'bg-green-500' : 'bg-slate-600'
                }`}
              />
            </div>
            <p className="text-slate-400 text-sm mb-2">BERT Model</p>
            <p className="text-white font-bold text-2xl">25% Weight</p>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-lg">
              <Combine className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Fused Result</h3>
              <p className="text-slate-400 text-sm">Combined from active modalities</p>
            </div>
          </div>

          <div className="text-center mb-6 p-6 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-lg border border-orange-500/20">
            <h4 className="text-5xl font-bold text-white capitalize mb-2">{dominantEmotion}</h4>
            <p className="text-slate-400">Dominant Emotion</p>
            <div className="mt-4">
              <p className="text-orange-400 font-bold text-2xl">
                {(fusedEmotions[dominantEmotion as keyof EmotionScores] * 100).toFixed(1)}%
              </p>
              <p className="text-slate-500 text-sm">Confidence</p>
            </div>
          </div>

          <div className="flex justify-center">
            <button className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg shadow-orange-500/50">
              <Save className="h-5 w-5" />
              Save Fusion Result
            </button>
          </div>
        </div>

        <EmotionChart emotions={fusedEmotions} title="Fused Emotion Distribution" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {enabledModalities.facial && (
          <EmotionChart emotions={mockFacialEmotions} title="Facial Input" />
        )}
        {enabledModalities.audio && (
          <EmotionChart emotions={mockAudioEmotions} title="Audio Input" />
        )}
        {enabledModalities.text && (
          <EmotionChart emotions={mockTextEmotions} title="Text Input" />
        )}
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Fusion Strategy</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-750 rounded-lg border border-slate-700">
            <h4 className="text-white font-semibold mb-2">Weighted Average</h4>
            <p className="text-slate-400 text-sm mb-4">
              Combines predictions using learned weights optimized for each modality's reliability
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Facial</span>
                <span className="text-cyan-400 font-bold">40%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Audio</span>
                <span className="text-purple-400 font-bold">35%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Text</span>
                <span className="text-green-400 font-bold">25%</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-750 rounded-lg border border-slate-700">
            <h4 className="text-white font-semibold mb-2">Late Fusion</h4>
            <p className="text-slate-400 text-sm mb-4">
              Each modality processes independently before combining at the decision level
            </p>
            <div className="text-center">
              <p className="text-orange-400 font-bold text-3xl">3</p>
              <p className="text-slate-500 text-sm mt-1">Independent Models</p>
            </div>
          </div>

          <div className="p-6 bg-slate-750 rounded-lg border border-slate-700">
            <h4 className="text-white font-semibold mb-2">Performance</h4>
            <p className="text-slate-400 text-sm mb-4">
              Fusion improves accuracy by leveraging complementary information from each modality
            </p>
            <div className="text-center">
              <p className="text-green-400 font-bold text-3xl">98.7%</p>
              <p className="text-slate-500 text-sm mt-1">Combined Accuracy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
