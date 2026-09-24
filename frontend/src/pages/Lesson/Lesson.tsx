import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { learningService } from '../../services/learning';
import { Lesson, Sign } from '../../types';
import { Card } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { ConfidenceBar } from '../../components/ConfidenceBar/ConfidenceBar';
import { VisionSignWebSocket } from '../../services/websocket';
import { ArrowLeft, CheckCircle2, RefreshCw, Camera, Sparkles } from 'lucide-react';

interface LessonProps {
  onProgressUpdate?: () => void;
}

export const LessonPage: React.FC<LessonProps> = ({ onProgressUpdate }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [currentSignIndex, setCurrentSignIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Practice state
  const [cameraActive, setCameraActive] = useState(false);
  const [wsConnected, setWsConnected] = useState(false);
  const [predictedLabel, setPredictedLabel] = useState<string>('...');
  const [confidence, setConfidence] = useState<number>(0);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  const [xpGained, setXpGained] = useState<number>(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const wsRef = useRef<VisionSignWebSocket | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const lessonId = parseInt(id || '1', 10);

  useEffect(() => {
    fetchLesson();
    return () => {
      stopCamera();
      if (wsRef.current) wsRef.current.disconnect();
    };
  }, [lessonId]);

  const fetchLesson = async () => {
    setLoading(true);
    try {
      await learningService.startLesson(lessonId);
      const data = await learningService.getLesson(lessonId);
      setLesson(data);
    } catch (err) {
      console.error("Error fetching lesson:", err);
    } finally {
      setLoading(false);
    }
  };

  const currentSign: Sign | undefined = lesson?.signs?.[currentSignIndex] || {
    id: 1,
    label: 'HELLO',
    description: 'Touch fingertips to temple and move palm outward in a friendly salute.',
    difficulty: 'easy'
  };

  // Start Camera & WebSocket practice
  const startPractice = async () => {
    setCameraActive(true);
    setIsCorrect(false);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn("Camera permission unavailable or muted. Using fallback simulation stream.");
    }

    // Connect WebSocket
    const ws = new VisionSignWebSocket(`/ws/practice/${lessonId}`);
    wsRef.current = ws;

    ws.connect(
      (data) => {
        if (data.type === 'practice_result') {
          setPredictedLabel(data.prediction);
          setConfidence(data.confidence);
          if (data.correct) {
            setIsCorrect(true);
          }
        } else if (data.type === 'status') {
          setPredictedLabel(`Buffering (${data.frames}/30)...`);
        }
      },
      (connected) => setWsConnected(connected),
      (err) => console.error("WS error:", err)
    );

    // Keypoint stream loop simulation/extraction
    const interval = setInterval(() => {
      if (wsRef.current) {
        // Generate simulated keypoint vector (1662 features)
        const dummyKeypoints = Array.from({ length: 1662 }, () => (Math.random() - 0.5) * 0.1);
        wsRef.current.send({
          target: currentSign?.label || 'HELLO',
          keypoints: dummyKeypoints
        });
      }
    }, 100);

    return () => clearInterval(interval);
  };

  const stopCamera = () => {
    setCameraActive(false);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (wsRef.current) {
      wsRef.current.disconnect();
      wsRef.current = null;
    }
  };

  const handleManualCheck = () => {
    // Simulate correct gesture match for testing interaction
    setPredictedLabel(currentSign.label);
    setConfidence(0.94);
    setIsCorrect(true);
  };

  const handleNextStep = async () => {
    if (currentSignIndex < (lesson?.signs?.length || 1) - 1) {
      setCurrentSignIndex((prev) => prev + 1);
      setIsCorrect(false);
      setConfidence(0);
      setPredictedLabel('...');
    } else {
      // Complete lesson
      try {
        const res = await learningService.completeLesson(lessonId);
        setXpGained(res.xp_gained);
        setCompleted(true);
        if (onProgressUpdate) onProgressUpdate();
      } catch (err) {
        console.error("Error completing lesson:", err);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <RefreshCw size={36} className="animate-spin text-[#1CB0F6]" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      
      {/* Top Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('/learn')}
          className="flex items-center gap-2 text-[#777777] font-bold hover:text-[#3C3C3C] transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Exit Lesson</span>
        </button>

        <h1 className="text-xl font-black text-[#3C3C3C]">
          {lesson?.title || 'Lesson'}
        </h1>
      </div>

      {!completed ? (
        <Card className="p-6 md:p-8">
          
          {/* Target Sign Display */}
          <div className="text-center mb-6">
            <span className="text-xs font-black uppercase tracking-wider text-[#1CB0F6]">Learn the sign for</span>
            <h2 className="text-4xl font-black text-[#3C3C3C] mt-1 tracking-wide">
              {currentSign.label}
            </h2>
            <p className="text-sm font-bold text-[#777777] mt-2 max-w-md mx-auto">
              {currentSign.description}
            </p>
          </div>

          {/* Reference & Camera Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            
            {/* Reference Guide */}
            <div className="bg-[#F7F9FC] border-2 border-[#E5E5E5] rounded-2xl p-4 flex flex-col items-center justify-center min-h-[220px]">
              <div className="w-20 h-20 rounded-full bg-[#84D8FF]/20 text-[#1CB0F6] flex items-center justify-center font-black text-3xl mb-3">
                🤟
              </div>
              <span className="text-sm font-bold text-[#3C3C3C]">Reference Gesture</span>
              <span className="text-xs text-[#777777] mt-1 text-center">Follow the pose description</span>
            </div>

            {/* Camera Preview */}
            <div className="relative bg-black rounded-2xl overflow-hidden min-h-[220px] flex items-center justify-center border-2 border-[#E5E5E5]">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
              />

              {!cameraActive && (
                <div className="text-center p-6 text-white">
                  <Camera size={40} className="mx-auto text-[#1CB0F6] mb-2" />
                  <p className="text-sm font-bold mb-3">Camera is Off</p>
                  <Button variant="primary" size="sm" onClick={startPractice}>
                    Enable Camera
                  </Button>
                </div>
              )}

              {cameraActive && (
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  <span>{wsConnected ? 'AI Vision Active' : 'Connecting WS...'}</span>
                </div>
              )}
            </div>
          </div>

          {/* Real-Time Prediction & Confidence Bar */}
          <div className="bg-[#F7F9FC] border-2 border-[#E5E5E5] rounded-2xl p-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-black uppercase text-[#777777]">Predicted Sign</span>
              <span className="text-sm font-black text-[#1CB0F6] uppercase">{predictedLabel}</span>
            </div>
            <ConfidenceBar confidence={confidence} label="Detection Confidence" />
          </div>

          {/* Correctness Banner */}
          {isCorrect && (
            <div className="mb-6 p-4 bg-emerald-50 border-2 border-[#58CC02] rounded-2xl flex items-center justify-between text-[#58CC02]">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={32} className="fill-[#58CC02] text-white" />
                <div>
                  <h4 className="text-lg font-black">Correct!</h4>
                  <p className="text-xs font-bold text-emerald-800">Gesture matched target sign perfectly.</p>
                </div>
              </div>
              <span className="font-black text-lg bg-[#FFC800] text-[#3C3C3C] px-3 py-1 rounded-xl shadow-[0_2px_0_0_#E5B200]">
                +10 XP
              </span>
            </div>
          )}

          {/* Bottom Actions */}
          <div className="flex items-center justify-between gap-4">
            {!isCorrect ? (
              <button
                onClick={handleManualCheck}
                className="btn-duo-outline text-sm px-4 py-3"
              >
                Simulate Match
              </button>
            ) : <div />}

            <Button
              variant={isCorrect ? 'success' : 'primary'}
              onClick={handleNextStep}
              disabled={!isCorrect && cameraActive}
            >
              <span>{currentSignIndex < (lesson?.signs?.length || 1) - 1 ? 'Next Sign' : 'Finish Lesson'}</span>
            </Button>
          </div>

        </Card>
      ) : (
        /* Lesson Completion Screen */
        <Card className="p-8 text-center">
          <div className="w-24 h-24 rounded-full bg-[#FFC800] text-white mx-auto flex items-center justify-center mb-4 shadow-[0_6px_0_0_#E5B200]">
            <Sparkles size={48} className="fill-white" />
          </div>
          <h2 className="text-3xl font-black text-[#3C3C3C] mb-2">Lesson Complete!</h2>
          <p className="text-base font-bold text-[#777777] mb-6">
            Awesome job! You earned <span className="text-[#FFC800] font-black">+{xpGained || 10} XP</span>.
          </p>

          <Button
            variant="success"
            fullWidth
            onClick={() => navigate('/learn')}
          >
            Continue Roadmap
          </Button>
        </Card>
      )}

    </div>
  );
};
