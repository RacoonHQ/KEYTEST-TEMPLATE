import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { getLayout } from './constants';
import { Key } from './components/Key';
import { MouseTester } from './components/MouseTester';
import { EventLog } from './components/EventLog';
import { MouseState, KeyHistoryItem } from './types';

const App: React.FC = () => {
  // State
  const [platform, setPlatform] = useState<'windows' | 'mac'>('windows');
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [historicalKeys, setHistoricalKeys] = useState<Set<string>>(new Set());
  const [keyHistory, setKeyHistory] = useState<KeyHistoryItem[]>([]);
  const [showDevInfo, setShowDevInfo] = useState(false);
  const [mouseState, setMouseState] = useState<MouseState>({
    x: 0,
    y: 0,
    left: false,
    middle: false,
    right: false,
    btn3: false,
    btn4: false,
    scrollDeltaY: 0
  });

  // Initialize platform detection
  useEffect(() => {
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    setPlatform(isMac ? 'mac' : 'windows');
  }, []);

  const currentLayout = useMemo(() => getLayout(platform), [platform]);

  // -------------------------
  // Event Handlers
  // -------------------------

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Prevent default for some keys to keep focus in window, but allow Reload (F5/Ctrl+R)
    if (
      e.code === 'Tab' || 
      e.code === 'AltLeft' || 
      e.code === 'AltRight' || 
      e.code.startsWith('Arrow') ||
      e.code === 'ContextMenu' ||
      e.code === 'Space'
    ) {
      e.preventDefault();
    }

    setPressedKeys(prev => {
      const next = new Set(prev);
      next.add(e.code);
      return next;
    });

    setHistoricalKeys(prev => {
      const next = new Set(prev);
      next.add(e.code);
      return next;
    });

    setKeyHistory(prev => {
      const newItem: KeyHistoryItem = {
        key: e.key,
        code: e.code,
        timestamp: Date.now()
      };
      // Keep last 50
      return [...prev.slice(-49), newItem];
    });
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    e.preventDefault();
    setPressedKeys(prev => {
      const next = new Set(prev);
      next.delete(e.code);
      return next;
    });
  }, []);

  const handleMouseDown = useCallback((e: MouseEvent) => {
    setMouseState(prev => ({
      ...prev,
      left: (e.buttons & 1) === 1,
      right: (e.buttons & 2) === 2,
      middle: (e.buttons & 4) === 4,
      btn3: (e.buttons & 8) === 8,
      btn4: (e.buttons & 16) === 16,
    }));
  }, []);

  const handleMouseUp = useCallback((e: MouseEvent) => {
    setMouseState(prev => ({
      ...prev,
      left: (e.buttons & 1) === 1,
      right: (e.buttons & 2) === 2,
      middle: (e.buttons & 4) === 4,
      btn3: (e.buttons & 8) === 8,
      btn4: (e.buttons & 16) === 16,
    }));
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMouseState(prev => ({
      ...prev,
      x: e.clientX,
      y: e.clientY
    }));
  }, []);

  const handleWheel = useCallback((e: WheelEvent) => {
    setMouseState(prev => ({
      ...prev,
      scrollDeltaY: e.deltaY
    }));
    
    // Reset scroll indicator after a short delay
    const timeout = setTimeout(() => {
      setMouseState(prev => ({ ...prev, scrollDeltaY: 0 }));
    }, 200);
    
    return () => clearTimeout(timeout);
  }, []);

  const handleContextMenu = useCallback((e: MouseEvent) => {
    e.preventDefault();
  }, []);

  // -------------------------
  // Effects
  // -------------------------

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('wheel', handleWheel);
    window.addEventListener('contextmenu', handleContextMenu);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [handleKeyDown, handleKeyUp, handleMouseDown, handleMouseUp, handleMouseMove, handleWheel, handleContextMenu]);

  const resetAll = () => {
    setHistoricalKeys(new Set());
    setPressedKeys(new Set());
    setKeyHistory([]);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-cyan-500/30 relative">
      {/* Header */}
      <header className="fixed top-0 w-full bg-slate-900/90 backdrop-blur-md border-b border-cyan-900/30 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-white hidden sm:block">
              KEY<span className="text-cyan-400">TEST</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            
            {/* Platform Switcher */}
            <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
               <button 
                onClick={() => setPlatform('windows')}
                className={`px-3 py-1 rounded text-xs font-bold transition-all ${platform === 'windows' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
               >
                 WIN
               </button>
               <button 
                onClick={() => setPlatform('mac')}
                className={`px-3 py-1 rounded text-xs font-bold transition-all ${platform === 'mac' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
               >
                 MAC
               </button>
            </div>

            <button 
              onClick={resetAll}
              className="bg-slate-800 hover:bg-cyan-600 text-cyan-400 hover:text-white border border-cyan-500/50 px-4 py-1.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-cyan-500/20"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Top Section: Mouse & Logs (Fixed Height for scrolling) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 h-80 lg:h-96 flex justify-center">
            <MouseTester mouseState={mouseState} />
          </div>
          <div className="lg:col-span-2 h-80 lg:h-96">
            <EventLog history={keyHistory} clearHistory={() => setKeyHistory([])} />
          </div>
        </div>

        {/* Keyboard Section */}
        <div className="bg-slate-800/50 p-2 md:p-8 rounded-2xl border border-slate-700 shadow-2xl relative overflow-hidden">
           {/* Decorative Elements */}
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

           <div className="overflow-x-auto pb-4 custom-scrollbar">
             <div className="min-w-[900px] flex flex-col gap-2">
              {currentLayout.map((row, rowIndex) => (
                <div key={rowIndex} className="flex">
                  {row.map((keyDef, keyIndex) => {
                    // Unique key generation
                    const uKey = `${rowIndex}-${keyIndex}-${keyDef.code}`;
                    return (
                      <Key 
                        key={uKey}
                        def={keyDef}
                        isPressed={pressedKeys.has(keyDef.code)}
                        wasPressed={historicalKeys.has(keyDef.code)}
                      />
                    );
                  })}
                </div>
              ))}
             </div>
           </div>
           
           <div className="mt-4 flex justify-between items-end text-slate-500 text-xs font-mono">
              <div>
                <p>PRESSED: <span className="text-cyan-400 text-lg font-bold">{pressedKeys.size}</span></p>
                <p>TESTED: <span className="text-green-400 text-lg font-bold">{historicalKeys.size}</span></p>
              </div>
              <div className="text-right">
                <p>LAYOUT: <span className="uppercase text-slate-300">{platform}</span></p>
              </div>
           </div>
        </div>

        {/* Info / Footer */}
        <div className="text-center text-slate-600 text-sm mt-8">
          <p>Compatible with standard ANSI layouts.</p>
          <p className="mt-2 text-xs opacity-50">Press F11 for Full Screen.</p>
        </div>

      </main>

      {/* Developer Link - Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        
        {/* Popover */}
        <div 
           className={`absolute bottom-16 right-0 w-48 bg-slate-800 border border-slate-600 rounded-lg shadow-xl p-3 transition-all duration-200 transform origin-bottom-right ${showDevInfo ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
        >
          <p className="text-xs text-slate-400 mb-1">Developed by</p>
          <p className="text-sm font-bold text-white mb-2">RacoonHQ</p>
          <a 
            href="https://github.com/RacoonHQ" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full text-center bg-cyan-600 hover:bg-cyan-500 text-white text-xs py-1.5 rounded transition-colors"
          >
            Visit Github
          </a>
        </div>

        <button 
          onClick={() => setShowDevInfo(!showDevInfo)}
          className="w-10 h-10 md:w-12 md:h-12 bg-slate-800 hover:bg-cyan-600 border border-slate-600 hover:border-cyan-400 text-slate-400 hover:text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
          title="About Developer"
        >
          {showDevInfo ? (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
               <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
             </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </button>
      </div>

    </div>
  );
};

export default App;