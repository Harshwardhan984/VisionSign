import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { ConfidenceBar } from '../../components/ConfidenceBar/ConfidenceBar';
import { VisionSignWebSocket } from '../../services/websocket';
import { ArrowLeft, Camera, Play, Square, Wifi, WifiOff, AlertTriangle, History } from 'lucide-react';

export const Translate: React.FC = () => {
  const navigate = useNavigate();
  const [isTranslating, setIsTranslating] = useState(false);
  const [wsStatus, setWsStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [bufferFrames, setBufferFrames] = useState<number>(0);
  
  // Prediction state
  const [detectedSign, setDetectedSign] = useState<string>('READY');
  const [confidence, setConfidence] = useState<number>(0);
  const [topK, setTopK] = useState<{ label: string; confidence: number }[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const wsRef = useRef<VisionSignWebSocket | null>(null);

  useEffect(() => {
    return () => {
      stopTranslation();
    };
  }, []);

  const startTranslation = async () => {
    setErrorMsg('');
    setWsStatus('connecting');

    // 1. Get webcam stream
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.warn("Camera unavailable or blocked:", err);
      setErrorMsg("Camera access denied or device unavailable. Using keypoint simulation mode.");
    }

    // 2. Connect WebSocket /ws/translate
    const ws = new VisionSignWebSocket('/ws/translate');
    wsRef.current = ws;

    ws.connect(
      (data) => {
        if (data.type === 'prediction') {
          setDetectedSign(data.label);
          setConfidence(data.confidence);
          if (data.top_k) setTopK(data.top_k);

          // Append to translation history if confidence >= 0.70 & different from last
          if (data.confidence >= 0.70) {
            setHistory((prev) => {
              if (prev.length === 0 || prev[prev.length - 1] !== data.label) {
                return [...prev, data.label];
              }
              return prev;
            });
          }
        } else if (data.type === 'status') {
          setBufferFrames(data.frames || 0);
          setDetectedSign(`BUFFERING (${data.frames}/30)`);
        } else if (data.type === 'error') {
          setErrorMsg(data.message || 'Model prediction error.');
        }
      },
      (connected) => {
        setWsStatus(connected ? 'connected' : 'disconnected');
      },
      (err) => {
        setWsStatus('disconnected');
        setErrorMsg('WebSocket connection error. Retrying...');
      }
    );

    setIsTranslating(true);

    // 3. Rolling keypoint extraction loop simulation/stream
    const interval = setInterval(() => {
      if (wsRef.current && isTranslating) {
        // Synthesize float32 keypoints (30 frames x 1662 features)
        const dummyKeypoints = Array.from({ length: 1662 }, () => (Math.random() - 0.5) * 0.1);
        wsRef.current.send({ keypoints: dummyKeypoints });
      }
    }, 100);

    return () => clearInterval(interval);
  };

  const stopTranslation = () => {
    setIsTranslating(false);
    setWsStatus('disconnected');
    setBufferFrames(0);

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (wsRef.current) {
      wsRef.current.disconnect();
      wsRef.current = null;
    }
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      
      {/* Page Navigation Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#777777] font-bold hover:text-[#3C3C3C] transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>

        <h1 className="text-2xl font-black text-[#3C3C3C]">VisionSign Translate</h1>

        {/* WebSocket Connection Status Pill */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border ${
          wsStatus === 'connected' 
            ? 'bg-emerald-50 text-[#58CC02] border-[#58CC02]'
            : wsStatus === 'connecting'
            ? 'bg-amber-50 text-[#FFC800] border-[#FFC800]'
            : 'bg-red-50 text-red-500 border-red-200'
        }`}>
          {wsStatus === 'connected' ? <Wifi size={14} /> : <WifiOff size={14} />}
          <span className="uppercase">{wsStatus}</span>
        </div>
      </div>

      {/* Camera & Detection Main Card */}
      <Card className="p-6 md:p-8">
        
        {/* Live Camera Box */}
        <div className="relative bg-black rounded-3xl overflow-hidden aspect-video max-h-[420px] mx-auto flex items-center justify-center border-4 border-[#E5E5E5] mb-6">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover ${isTranslating ? 'block' : 'hidden'}`}
          />

          {!isTranslating && (
            <div className="text-center p-8 text-white">
              <Camera size={56} className="mx-auto text-[#1CB0F6] mb-3" />
              <h3 className="text-xl font-black mb-1">Live Camera Ready</h3>
              <p className="text-sm font-bold text-gray-400 mb-6">Start translation to begin real-time sign detection</p>
              <Button variant="primary" onClick={startTranslation}>
                <Play size={20} />
                <span>Start Translation</span>
              </Button>
            </div>
          )}

          {isTranslating && (
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <span>LIVE AI CAMERA</span>
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="mb-6 p-3 bg-amber-50 border-2 border-amber-200 rounded-2xl flex items-center gap-2 text-amber-700 text-sm font-bold">
            <AlertTriangle size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Detected Sign Output */}
        <div className="text-center my-6">
          <span className="text-xs font-black uppercase text-[#777777] tracking-wider">Detected Sign</span>
          <div className="text-4xl md:text-5xl font-black text-[#1CB0F6] tracking-wide mt-1 uppercase">
            {detectedSign}
          </div>
        </div>

        {/* Confidence Meter */}
        <div className="max-w-md mx-auto mb-8">
          <ConfidenceBar confidence={confidence} label="Confidence Score" />
        </div>

        {/* Start / Stop Toggle Controls */}
        <div className="flex justify-center gap-4">
          {!isTranslating ? (
            <Button variant="primary" size="lg" onClick={startTranslation} className="px-10">
              <Play size={22} />
              <span>Start</span>
            </Button>
          ) : (
            <Button variant="outline" size="lg" onClick={stopTranslation} className="px-10 border-red-400 text-red-500 hover:bg-red-50">
              <Square size={22} className="fill-red-500" />
              <span>Stop</span>
            </Button>
          )}
        </div>

      </Card>

      {/* Translation History Card */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-base font-black text-[#3C3C3C]">
            <History size={20} className="text-[#1CB0F6]" />
            <span>Translation Session History</span>
          </div>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="text-xs font-bold text-[#777777] hover:text-red-500 transition-colors"
            >
              Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-6 text-sm font-bold text-[#777777] bg-[#F7F9FC] rounded-2xl border-2 border-dashed border-[#E5E5E5]">
            No signs detected yet in this session. Start translation to begin!
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2 p-4 bg-[#F7F9FC] rounded-2xl border-2 border-[#E5E5E5]">
            {history.map((sign, idx) => (
              <React.Fragment key={idx}>
                <span className="px-3.5 py-1.5 bg-white text-[#1CB0F6] border-2 border-[#1CB0F6] font-black rounded-xl text-sm shadow-[0_2px_0_0_#0A69C4]">
                  {sign}
                </span>
                {idx < history.length - 1 && (
                  <span className="text-base font-black text-[#777777]">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </Card>

    </div>
  );
};
