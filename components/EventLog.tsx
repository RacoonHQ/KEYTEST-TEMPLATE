import React from 'react';
import { KeyHistoryItem } from '../types';

interface EventLogProps {
  history: KeyHistoryItem[];
  clearHistory: () => void;
}

export const EventLog: React.FC<EventLogProps> = ({ history, clearHistory }) => {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg p-4 h-full flex flex-col w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-cyan-400 font-bold uppercase tracking-widest text-sm">Input Log</h2>
        <button 
          onClick={clearHistory}
          className="text-[10px] bg-slate-700 hover:bg-red-900 hover:text-red-200 text-slate-300 px-2 py-1 rounded transition-colors"
        >
          CLEAR
        </button>
      </div>
      <div className="flex-1 overflow-y-auto space-y-1 pr-2 font-mono text-xs">
        {history.length === 0 && (
          <div className="text-slate-600 italic text-center mt-10">Waiting for input...</div>
        )}
        {history.slice().reverse().map((item, idx) => (
          <div key={`${item.code}-${idx}`} className="flex justify-between border-b border-slate-700/50 pb-1 last:border-0 animate-fadeIn">
            <span className="text-cyan-200 font-bold">{item.key === ' ' ? 'Space' : item.key}</span>
            <span className="text-slate-500">{item.code}</span>
          </div>
        ))}
      </div>
    </div>
  );
};