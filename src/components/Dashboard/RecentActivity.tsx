import { Clock, Camera, Mic, FileText, Combine } from 'lucide-react';

interface Activity {
  id: string;
  type: 'facial' | 'audio' | 'text' | 'multimodal';
  emotion: string;
  confidence: number;
  timestamp: string;
}

const mockActivities: Activity[] = [
  { id: '1', type: 'facial', emotion: 'Happy', confidence: 92, timestamp: '2 min ago' },
  { id: '2', type: 'text', emotion: 'Neutral', confidence: 88, timestamp: '5 min ago' },
  { id: '3', type: 'multimodal', emotion: 'Surprised', confidence: 95, timestamp: '12 min ago' },
  { id: '4', type: 'audio', emotion: 'Sad', confidence: 87, timestamp: '18 min ago' },
  { id: '5', type: 'facial', emotion: 'Angry', confidence: 91, timestamp: '25 min ago' },
];

const typeIcons = {
  facial: Camera,
  audio: Mic,
  text: FileText,
  multimodal: Combine,
};

const typeColors = {
  facial: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  audio: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  text: 'bg-green-500/10 text-green-400 border-green-500/20',
  multimodal: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
};

export default function RecentActivity() {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {mockActivities.map((activity) => {
          const Icon = typeIcons[activity.type];
          return (
            <div
              key={activity.id}
              className="flex items-center gap-4 p-4 bg-slate-750 rounded-lg border border-slate-700 hover:border-slate-600 transition-all"
            >
              <div className={`p-3 rounded-lg border ${typeColors[activity.type]}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-white font-medium capitalize">{activity.type} Analysis</p>
                  <span className="text-slate-400 text-sm flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {activity.timestamp}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-slate-400 text-sm">Emotion: {activity.emotion}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-cyan-400 text-sm font-medium">
                    {activity.confidence}% confidence
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
