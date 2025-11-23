import React, { useRef, useEffect, useState } from 'react';
import { MouseState } from '../types';

interface MouseTesterProps {
  mouseState: MouseState;
}

export const MouseTester: React.FC<MouseTesterProps> = ({ mouseState }) => {
  const [history, setHistory] = useState<{x: number, y: number}[]>([]);
  const lastTime = useRef(Date.now());

  // Track movement trail for sensor visualization
  useEffect(() => {
    const now = Date.now();
    // Throttling slightly to prevent too many state updates
    if (now - lastTime.current > 50) { 
        setHistory(prev => {
          const newHistory = [...prev, { x: mouseState.x, y: mouseState.y }];
          if (newHistory.length > 20) newHistory.shift();
          return newHistory;
        });
        lastTime.current = now;
    }
  }, [mouseState.x, mouseState.y]);

  // Color Constants
  const ACTIVE_COLOR = "#06b6d4"; // Cyan-500
  const SCROLL_COLOR = "#fbbf24"; // Amber-400
  const BASE_COLOR = "#1e293b";   // Slate-800
  const STROKE_COLOR = "#334155"; // Slate-700
  const TEXT_ACTIVE = "#22d3ee";  // Cyan-400

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-800 rounded-xl border border-slate-700 shadow-lg w-full h-full relative overflow-hidden">
       {/* Background Grid Pattern for "Sensor" feel */}
       <div className="absolute inset-0 opacity-10 pointer-events-none" 
            style={{
                backgroundImage: `linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)`,
                backgroundSize: '20px 20px'
            }}>
       </div>

      <h2 className="text-cyan-400 font-bold mb-6 uppercase tracking-widest text-sm relative z-10">Mouse Interaction</h2>
      
      <div className="relative w-48 h-64 z-10">
        <svg viewBox="0 0 200 320" className="w-full h-full drop-shadow-2xl">
          {/* Defs for Glows */}
          <defs>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Mouse Body (Base) */}
          <path 
            d="M 20,120 L 20,220 C 20,280 60,310 100,310 C 140,310 180,280 180,220 L 180,120 L 20,120 Z" 
            fill={BASE_COLOR} 
            stroke={STROKE_COLOR} 
            strokeWidth="3"
          />

          {/* Left Button */}
          <path 
            d="M 20,115 L 95,115 L 95,60 C 95,60 95,30 50,40 C 30,45 20,60 20,70 L 20,115 Z" 
            fill={mouseState.left ? ACTIVE_COLOR : BASE_COLOR} 
            stroke={STROKE_COLOR} 
            strokeWidth="3"
            className="transition-colors duration-75"
          />
          {/* Left Button Label */}
           <text x="50" y="90" fontSize="12" fill={mouseState.left ? "#0f172a" : "#64748b"} textAnchor="middle" fontWeight="bold" style={{pointerEvents:'none'}}>LMB</text>


          {/* Right Button */}
          <path 
            d="M 105,115 L 180,115 L 180,70 C 180,60 170,45 150,40 C 105,30 105,60 105,60 L 105,115 Z" 
            fill={mouseState.right ? ACTIVE_COLOR : BASE_COLOR} 
            stroke={STROKE_COLOR} 
            strokeWidth="3"
            className="transition-colors duration-75"
          />
          {/* Right Button Label */}
          <text x="150" y="90" fontSize="12" fill={mouseState.right ? "#0f172a" : "#64748b"} textAnchor="middle" fontWeight="bold" style={{pointerEvents:'none'}}>RMB</text>


          {/* Scroll Wheel / Middle Button */}
          <rect 
            x="88" y="50" width="24" height="55" rx="8" 
            fill={mouseState.middle ? ACTIVE_COLOR : BASE_COLOR}
            stroke={mouseState.scrollDeltaY !== 0 ? SCROLL_COLOR : STROKE_COLOR} 
            strokeWidth={mouseState.scrollDeltaY !== 0 ? "3" : "2"}
            className="transition-colors duration-75"
          />
          {/* Scroll Animation Lines */}
          {mouseState.scrollDeltaY !== 0 && (
             <g className={mouseState.scrollDeltaY > 0 ? "animate-bounce" : "animate-bounce-reverse"}>
                <path d="M 94,65 L 106,65" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                <path d="M 94,75 L 106,75" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                <path d="M 94,85 L 106,85" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
             </g>
          )}

          {/* Side Button 4 (Forward) */}
          <path 
            d="M 15,140 L 20,140 L 20,170 L 15,170 C 10,170 10,140 15,140 Z" 
            fill={mouseState.btn4 ? "#a855f7" : BASE_COLOR} 
            stroke={STROKE_COLOR} 
            strokeWidth="2"
          />
           {/* Side Button 3 (Back) */}
           <path 
            d="M 15,180 L 20,180 L 20,210 L 15,210 C 10,210 10,180 15,180 Z" 
            fill={mouseState.btn3 ? "#a855f7" : BASE_COLOR} 
            stroke={STROKE_COLOR} 
            strokeWidth="2"
          />
        </svg>

        {/* Floating Sensor Info */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
             <div className="flex flex-col items-center">
                <span className="text-[10px] text-slate-500 font-mono tracking-tighter">X: {mouseState.x} Y: {mouseState.y}</span>
                {mouseState.scrollDeltaY !== 0 && (
                    <span className="text-xs text-amber-400 font-bold animate-pulse">SCROLLING</span>
                )}
             </div>
        </div>
      </div>

      <div className="mt-8 flex gap-3 text-xs font-mono text-slate-400">
        <div className={`px-2 py-1 rounded border ${mouseState.btn3 ? 'bg-purple-500/20 border-purple-500 text-purple-300' : 'border-slate-700'}`}>B3: BACK</div>
        <div className={`px-2 py-1 rounded border ${mouseState.btn4 ? 'bg-purple-500/20 border-purple-500 text-purple-300' : 'border-slate-700'}`}>B4: FWD</div>
      </div>

    </div>
  );
};