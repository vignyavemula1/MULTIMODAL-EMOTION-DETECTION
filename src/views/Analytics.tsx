import { TrendingUp, Calendar, BarChart3, PieChart } from 'lucide-react';
import EmotionChart from '../components/Dashboard/EmotionChart';
import { EmotionScores } from '../types/emotion';

export default function Analytics() {
  const weeklyEmotions: EmotionScores = {
    happy: 0.38,
    sad: 0.14,
    angry: 0.09,
    surprised: 0.16,
    fear: 0.08,
    disgust: 0.05,
    neutral: 0.10,
  };

  const timeSeriesData = [
    { day: 'Mon', happy: 0.35, sad: 0.12, angry: 0.08, neutral: 0.15 },
    { day: 'Tue', happy: 0.42, sad: 0.10, angry: 0.06, neutral: 0.12 },
    { day: 'Wed', happy: 0.38, sad: 0.15, angry: 0.10, neutral: 0.14 },
    { day: 'Thu', happy: 0.45, sad: 0.08, angry: 0.07, neutral: 0.10 },
    { day: 'Fri', happy: 0.52, sad: 0.06, angry: 0.05, neutral: 0.08 },
    { day: 'Sat', happy: 0.48, sad: 0.09, angry: 0.06, neutral: 0.11 },
    { day: 'Sun', happy: 0.40, sad: 0.11, angry: 0.07, neutral: 0.13 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h2>
        <p className="text-slate-400">
          Comprehensive insights and trends from your emotion recognition data
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Total Sessions</p>
              <p className="text-3xl font-bold text-white mt-2">1,247</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-4 w-4 text-green-400" />
                <span className="text-sm font-medium text-green-400">+12.5%</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Avg Duration</p>
              <p className="text-3xl font-bold text-white mt-2">4.2m</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-4 w-4 text-green-400" />
                <span className="text-sm font-medium text-green-400">+8.3%</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600">
              <Calendar className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Top Emotion</p>
              <p className="text-3xl font-bold text-white mt-2">Happy</p>
              <div className="flex items-center gap-1 mt-2">
                <span className="text-sm font-medium text-yellow-400">38.2%</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-gradient-to-br from-orange-500 to-red-600">
              <PieChart className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Accuracy</p>
              <p className="text-3xl font-bold text-white mt-2">94.3%</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-4 w-4 text-green-400" />
                <span className="text-sm font-medium text-green-400">+3.2%</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmotionChart emotions={weeklyEmotions} title="Weekly Emotion Distribution" />

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Mood Trend</h3>
          <div className="space-y-4">
            {timeSeriesData.map((data, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm font-medium">{data.day}</span>
                  <span className="text-white text-sm font-bold">
                    {((data.happy - data.sad) * 100).toFixed(0)}
                  </span>
                </div>
                <div className="flex gap-1 h-2">
                  <div
                    className="bg-yellow-500 rounded-full"
                    style={{ width: `${data.happy * 100}%` }}
                  />
                  <div
                    className="bg-blue-500 rounded-full"
                    style={{ width: `${data.sad * 100}%` }}
                  />
                  <div
                    className="bg-red-500 rounded-full"
                    style={{ width: `${data.angry * 100}%` }}
                  />
                  <div
                    className="bg-slate-500 rounded-full"
                    style={{ width: `${data.neutral * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-slate-700">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <span className="text-slate-400 text-sm">Happy</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <span className="text-slate-400 text-sm">Sad</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="text-slate-400 text-sm">Angry</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-slate-500 rounded-full" />
              <span className="text-slate-400 text-sm">Neutral</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Performance by Modality</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-750 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-white font-semibold">Facial</h4>
              <span className="text-cyan-400 font-bold text-xl">97.8%</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Precision</span>
                  <span className="text-white">96.5%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: '96.5%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Recall</span>
                  <span className="text-white">98.2%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: '98.2%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">F1-Score</span>
                  <span className="text-white">97.3%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: '97.3%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-750 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-white font-semibold">Audio</h4>
              <span className="text-purple-400 font-bold text-xl">94.2%</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Precision</span>
                  <span className="text-white">93.8%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: '93.8%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Recall</span>
                  <span className="text-white">94.6%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: '94.6%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">F1-Score</span>
                  <span className="text-white">94.2%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: '94.2%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-750 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-white font-semibold">Text</h4>
              <span className="text-green-400 font-bold text-xl">96.5%</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Precision</span>
                  <span className="text-white">95.9%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: '95.9%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Recall</span>
                  <span className="text-white">97.1%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: '97.1%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">F1-Score</span>
                  <span className="text-white">96.5%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: '96.5%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Confusion Matrix</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-slate-400 font-medium pb-2"></th>
                  <th className="text-slate-400 font-medium pb-2 px-2">Happy</th>
                  <th className="text-slate-400 font-medium pb-2 px-2">Sad</th>
                  <th className="text-slate-400 font-medium pb-2 px-2">Angry</th>
                  <th className="text-slate-400 font-medium pb-2 px-2">Neutral</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-slate-400 py-2">Happy</td>
                  <td className="text-center py-2 px-2"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded">95</span></td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">2</span></td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">1</span></td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">2</span></td>
                </tr>
                <tr>
                  <td className="text-slate-400 py-2">Sad</td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">3</span></td>
                  <td className="text-center py-2 px-2"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded">92</span></td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">2</span></td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">3</span></td>
                </tr>
                <tr>
                  <td className="text-slate-400 py-2">Angry</td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">1</span></td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">2</span></td>
                  <td className="text-center py-2 px-2"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded">94</span></td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">3</span></td>
                </tr>
                <tr>
                  <td className="text-slate-400 py-2">Neutral</td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">2</span></td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">4</span></td>
                  <td className="text-center py-2 px-2"><span className="text-slate-500">1</span></td>
                  <td className="text-center py-2 px-2"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded">93</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Key Insights</h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
              <h4 className="text-green-400 font-medium mb-1">Positive Trend</h4>
              <p className="text-slate-400 text-sm">
                Overall mood has improved by 15% compared to last week, with happiness being the
                dominant emotion.
              </p>
            </div>
            <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
              <h4 className="text-cyan-400 font-medium mb-1">Peak Performance</h4>
              <p className="text-slate-400 text-sm">
                Facial recognition model shows the highest accuracy at 97.8%, followed by text
                analysis at 96.5%.
              </p>
            </div>
            <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
              <h4 className="text-purple-400 font-medium mb-1">Session Growth</h4>
              <p className="text-slate-400 text-sm">
                Total analysis sessions increased by 12.5%, indicating higher user engagement and
                system adoption.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
