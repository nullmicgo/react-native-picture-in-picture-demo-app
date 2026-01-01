
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { PipState, LogEntry } from './types';
import { VIDEO_URL } from './constants';
import StatusBanner from './components/StatusBanner';
import LogViewer from './components/LogViewer';

const App: React.FC = () => {
  const [pipState, setPipState] = useState<PipState>(PipState.INACTIVE);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  const addLog = useCallback((message: string, type: 'info' | 'success' | 'warning' = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [{ timestamp, message, type }, ...prev].slice(0, 50));
    console.log(`[${timestamp}] ${message}`);
  }, []);

  const handleEnterPip = async () => {
    try {
      if (videoRef.current) {
        if (document.pictureInPictureEnabled) {
          await videoRef.current.requestPictureInPicture();
        } else {
          alert('Picture-in-Picture is not supported in this browser.');
        }
      }
    } catch (error) {
      console.error('Failed to enter PiP:', error);
      addLog('Error: Failed to trigger PiP session', 'warning');
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onEnter = () => {
      setPipState(PipState.ACTIVE);
      addLog('PiP Started – counting impression', 'success');
    };

    const onLeave = () => {
      setPipState(PipState.INACTIVE);
      addLog('PiP Stopped – session ended', 'info');
    };

    video.addEventListener('enterpictureinpicture', onEnter);
    video.addEventListener('leavepictureinpicture', onLeave);

    return () => {
      video.removeEventListener('enterpictureinpicture', onEnter);
      video.removeEventListener('leavepictureinpicture', onLeave);
    };
  }, [addLog]);

  return (
    <div className="relative flex flex-col h-screen bg-black overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-900/20 to-transparent" />
      </div>

      <StatusBanner state={pipState} />

      {/* Main Video Container */}
      <div className="flex-1 flex flex-col items-center justify-center relative p-4">
        <div className="w-full max-w-4xl aspect-video bg-zinc-900 rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] relative border border-white/5">
          <video
            ref={videoRef}
            src={VIDEO_URL}
            className="w-full h-full object-contain"
            controls
            autoPlay
            muted
            playsInline
          />
          
          {/* Overlay Controls (Mobile Simulation View) */}
          <div className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300 ${pipState === PipState.ACTIVE ? 'opacity-0' : 'opacity-100'}`}>
            <button
              onClick={handleEnterPip}
              className="group relative flex flex-col items-center gap-4 bg-white/10 hover:bg-white/20 px-8 py-6 rounded-3xl border border-white/10 backdrop-blur-xl transition-all active:scale-95"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-lg group-hover:bg-blue-500 transition-colors">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight">Enter Picture in Picture</span>
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm font-medium tracking-wide">
            Swipe home or press the button to test PiP detection
          </p>
          <div className="mt-4 flex gap-3 justify-center">
            <span className="px-3 py-1 bg-zinc-800 rounded-md text-[10px] text-zinc-500 uppercase font-bold border border-zinc-700">iOS 14+</span>
            <span className="px-3 py-1 bg-zinc-800 rounded-md text-[10px] text-zinc-500 uppercase font-bold border border-zinc-700">Android 8+</span>
          </div>
        </div>
      </div>

      <LogViewer logs={logs} />
    </div>
  );
};

export default App;
