import { useState } from 'react';
import { Send, FileText, Trash2 } from 'lucide-react';

interface TextInputProps {
  onAnalyze: (text: string) => void;
}

export default function TextInput({ onAnalyze }: TextInputProps) {
  const [text, setText] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);

  const handleTextChange = (value: string) => {
    setText(value);
    setCharCount(value.length);
    setWordCount(value.trim().split(/\s+/).filter(word => word.length > 0).length);
  };

  const handleAnalyze = () => {
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  const handleClear = () => {
    setText('');
    setWordCount(0);
    setCharCount(0);
  };

  const sampleTexts = [
    "I'm so happy and excited about this amazing opportunity! Life is wonderful!",
    "I feel really sad and disappointed. Nothing seems to be going right.",
    "This is absolutely infuriating! I can't believe this happened again!",
    "Wow! I never expected this to happen. This is completely unexpected!",
  ];

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Text Input</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={handleClear}
            disabled={!text}
            className="px-3 py-2 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg font-medium transition-all flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </button>
          <button
            onClick={handleAnalyze}
            disabled={!text.trim()}
            className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-500 text-white rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg shadow-green-500/50"
          >
            <Send className="h-4 w-4" />
            Analyze
          </button>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => handleTextChange(e.target.value)}
        placeholder="Enter your text here for emotion analysis..."
        className="w-full h-48 bg-slate-900 border border-slate-700 rounded-lg p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
      />

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-6 text-sm">
          <span className="text-slate-400">
            Words: <span className="text-white font-medium">{wordCount}</span>
          </span>
          <span className="text-slate-400">
            Characters: <span className="text-white font-medium">{charCount}</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-slate-500" />
          <span className="text-slate-500 text-sm">Plain text supported</span>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-slate-400 text-sm mb-3">Sample texts:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {sampleTexts.map((sample, index) => (
            <button
              key={index}
              onClick={() => handleTextChange(sample)}
              className="text-left p-3 bg-slate-750 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 rounded-lg text-slate-300 text-sm transition-all"
            >
              {sample}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
