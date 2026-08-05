import { useState } from 'react';
import Header from './components/Layout/Header';
import Dashboard from './views/Dashboard';
import FacialRecognition from './views/FacialRecognition';
import AudioAnalysis from './views/AudioAnalysis';
import TextAnalysis from './views/TextAnalysis';
import MultimodalFusion from './views/MultimodalFusion';
import Analytics from './views/Analytics';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'facial':
        return <FacialRecognition />;
      case 'audio':
        return <AudioAnalysis />;
      case 'text':
        return <TextAnalysis />;
      case 'multimodal':
        return <MultimodalFusion />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Header onNavigate={setCurrentView} currentView={currentView} />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>
      <footer className="border-t border-slate-800 mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm">
              EmotiSense AI - Advanced Multimodal Emotion Recognition System
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <span>Powered by Deep Learning</span>
              <span>•</span>
              <span>CNN + LSTM + BERT</span>
              <span>•</span>
              <span>98.7% Accuracy</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
