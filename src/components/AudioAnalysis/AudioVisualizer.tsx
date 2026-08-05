import { EmotionScores } from '../../types/emotion';

interface AudioVisualizerProps {
  emotions?: EmotionScores;
}

export default function AudioVisualizer({ emotions }: AudioVisualizerProps) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Audio Features</h3>

      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Pitch</span>
            <span className="text-white font-bold">245 Hz</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
              style={{ width: '62%' }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Energy</span>
            <span className="text-white font-bold">78%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full transition-all duration-500"
              style={{ width: '78%' }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Tempo</span>
            <span className="text-white font-bold">120 BPM</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
              style={{ width: '65%' }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Spectral Centroid</span>
            <span className="text-white font-bold">2.4 kHz</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500"
              style={{ width: '55%' }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-slate-750 rounded-lg border border-slate-700">
        <h4 className="text-white font-medium mb-3">Extracted Features</h4>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-slate-400">MFCC:</span>
            <span className="text-white ml-2">13 coefficients</span>
          </div>
          <div>
            <span className="text-slate-400">ZCR:</span>
            <span className="text-white ml-2">0.42</span>
          </div>
          <div>
            <span className="text-slate-400">RMS:</span>
            <span className="text-white ml-2">0.68</span>
          </div>
          <div>
            <span className="text-slate-400">Chroma:</span>
            <span className="text-white ml-2">12 bands</span>
          </div>
        </div>
      </div>
    </div>
  );
}
