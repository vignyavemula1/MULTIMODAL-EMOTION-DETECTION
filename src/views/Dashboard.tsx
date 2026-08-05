import { Activity, Brain, TrendingUp, Users } from 'lucide-react';
import StatCard from '../components/Dashboard/StatCard';
import EmotionChart from '../components/Dashboard/EmotionChart';
import RecentActivity from '../components/Dashboard/RecentActivity';
import { EmotionScores } from '../types/emotion';

const mockEmotions: EmotionScores = {
  happy: 0.35,
  sad: 0.12,
  angry: 0.08,
  surprised: 0.15,
  fear: 0.07,
  disgust: 0.05,
  neutral: 0.18,
};

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Welcome to EmotiSense AI</h2>
        <p className="text-slate-400">
          Advanced multimodal emotion recognition powered by deep learning
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Sessions"
          value="1,247"
          icon={Activity}
          trend={{ value: '+12.5%', isPositive: true }}
          color="bg-gradient-to-br from-cyan-500 to-blue-600"
        />
        <StatCard
          title="Avg Confidence"
          value="94.3%"
          icon={TrendingUp}
          trend={{ value: '+3.2%', isPositive: true }}
          color="bg-gradient-to-br from-purple-500 to-pink-600"
        />
        <StatCard
          title="Active Models"
          value="12"
          icon={Brain}
          color="bg-gradient-to-br from-orange-500 to-red-600"
        />
        <StatCard
          title="Users"
          value="8,542"
          icon={Users}
          trend={{ value: '+18.7%', isPositive: true }}
          color="bg-gradient-to-br from-green-500 to-emerald-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmotionChart emotions={mockEmotions} title="Overall Emotion Distribution" />
        <RecentActivity />
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">System Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-slate-750 rounded-lg border border-slate-700">
            <div className="text-3xl font-bold text-cyan-400 mb-2">3</div>
            <p className="text-slate-400 text-sm">Modalities</p>
            <p className="text-slate-500 text-xs mt-1">Facial, Audio, Text</p>
          </div>
          <div className="text-center p-6 bg-slate-750 rounded-lg border border-slate-700">
            <div className="text-3xl font-bold text-purple-400 mb-2">7</div>
            <p className="text-slate-400 text-sm">Emotions Detected</p>
            <p className="text-slate-500 text-xs mt-1">Multi-class classification</p>
          </div>
          <div className="text-center p-6 bg-slate-750 rounded-lg border border-slate-700">
            <div className="text-3xl font-bold text-green-400 mb-2">98.2%</div>
            <p className="text-slate-400 text-sm">Model Accuracy</p>
            <p className="text-slate-500 text-xs mt-1">CNN + Transformer</p>
          </div>
        </div>
      </div>
    </div>
  );
}
