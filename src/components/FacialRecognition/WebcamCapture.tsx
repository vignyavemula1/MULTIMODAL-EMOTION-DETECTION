import { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Play, Pause } from 'lucide-react';

interface WebcamCaptureProps {
  onEmotionDetected?: (emotions: any) => void;
  isAnalyzing: boolean;
}

export default function WebcamCapture({ onEmotionDetected, isAnalyzing }: WebcamCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720, facingMode: 'user' },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsStreaming(true);
        setHasPermission(true);
      }
    } catch (error) {
      console.error('Error accessing webcam:', error);
      setHasPermission(false);
    }
  };

  const stopWebcam = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsStreaming(false);
  };

  useEffect(() => {
    return () => {
      stopWebcam();
    };
  }, []);

  useEffect(() => {
    if (!isAnalyzing || !isStreaming) return;

    const interval = setInterval(() => {
      if (videoRef.current && canvasRef.current && onEmotionDetected) {
        const mockEmotions = {
          happy: Math.random() * 0.4 + 0.3,
          sad: Math.random() * 0.2,
          angry: Math.random() * 0.15,
          surprised: Math.random() * 0.2,
          fear: Math.random() * 0.1,
          disgust: Math.random() * 0.1,
          neutral: Math.random() * 0.3,
        };
        onEmotionDetected(mockEmotions);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isAnalyzing, isStreaming, onEmotionDetected]);

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Live Webcam Feed</h3>
        <button
          onClick={isStreaming ? stopWebcam : startWebcam}
          className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
            isStreaming
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-cyan-600 hover:bg-cyan-700 text-white'
          }`}
        >
          {isStreaming ? (
            <>
              <CameraOff className="h-4 w-4" />
              Stop Camera
            </>
          ) : (
            <>
              <Camera className="h-4 w-4" />
              Start Camera
            </>
          )}
        </button>
      </div>

      <div className="relative aspect-video bg-slate-900 rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />
        <canvas ref={canvasRef} className="hidden" />

        {!isStreaming && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Camera className="h-16 w-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">
                {hasPermission === false
                  ? 'Camera permission denied'
                  : 'Click "Start Camera" to begin'}
              </p>
            </div>
          </div>
        )}

        {isStreaming && isAnalyzing && (
          <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 bg-white rounded-full" />
            Analyzing
          </div>
        )}

        {isStreaming && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 border border-slate-700">
              <p className="text-slate-300 text-sm">
                {isAnalyzing ? 'Real-time emotion detection active' : 'Ready for analysis'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
