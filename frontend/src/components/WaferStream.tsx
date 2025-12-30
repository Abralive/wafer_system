import React, { useState, useEffect } from 'react';

// 🔥 重點檢查這裡：有沒有這段 interface？
interface WaferStreamProps {
  url?: string;
  cameraName?: string; // 這一行必須存在
}

// 🔥 重點檢查這裡：變數後面有沒有 : React.FC<WaferStreamProps> ？
const WaferStream: React.FC<WaferStreamProps> = ({
  url = 'http://localhost:8000/video_feed',
  cameraName = 'CAM_01_LIVE'
}) => {
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const handleImageLoad = () => setIsConnected(true);
  const handleImageError = () => setIsConnected(false);

  useEffect(() => {
    const timer = setInterval(() => setLastUpdate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full bg-black rounded-lg overflow-hidden border border-slate-700 shadow-[0_0_15px_rgba(0,240,255,0.1)] group">
      {/* 標題列 */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/80 to-transparent p-4 flex justify-between items-start">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full transition-colors duration-300 ${isConnected ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-red-500 shadow-[0_0_8px_#ef4444]'}`}></div>
          <span className="font-mono text-sm tracking-widest text-wafer-teal">{cameraName}</span>
        </div>
        <div className="font-mono text-xs text-slate-400">
          {lastUpdate.toLocaleTimeString()}
        </div>
      </div>

      {/* 影像顯示區 */}
      <div className="relative w-full h-full flex items-center justify-center">
        <img
          src={url}
          alt="Stream"
          className={`w-full h-full object-cover transition-opacity duration-500 ${isConnected ? 'opacity-100' : 'opacity-0'}`}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />

        {!isConnected && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600 gap-4 bg-[#0B0F19]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
            <div className="text-center">
              <p className="font-mono text-sm text-red-400/80">SIGNAL_LOST</p>
              <p className="text-xs opacity-50 mt-1">Check connection: {url}</p>
            </div>
          </div>
        )}

        <div className="absolute left-0 right-0 h-[2px] bg-wafer-teal/50 shadow-[0_0_10px_#00F0FF] animate-scan pointer-events-none z-10"></div>
        <div className="absolute inset-0 z-10 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(255,0,0,0.02),rgba(255,0,0,0.06))] bg-[length:100%_4px,6px_100%]"></div>
      </div>

      {/* 底部數據 */}
      <div className="absolute bottom-4 left-4 z-20 font-mono text-xs text-wafer-teal bg-black/40 px-2 py-1 rounded backdrop-blur-sm border border-wafer-teal/20">
        FOV: 120mm | ZOOM: 5x | ISO: 800
      </div>
    </div>
  );
};

export default WaferStream;