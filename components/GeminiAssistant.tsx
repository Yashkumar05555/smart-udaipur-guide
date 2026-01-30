
import React, { useState } from 'react';
import { getSmartRoute } from '../services/geminiService';
import { INDIA_LOCATIONS } from '../constants';
import { RouteSuggestion, RouteOption } from '../types';

export const GeminiAssistant: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<RouteSuggestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<number>(0);
  const [dest, setDest] = useState('Fateh Sagar Lake');

  const udaipurLocations = INDIA_LOCATIONS.filter(l => l.city === 'Udaipur');

  const handleAskAI = async () => {
    setLoading(true);
    try {
      const res = await getSmartRoute("City Palace", dest, udaipurLocations);
      setSuggestion(res);
      setSelectedOption(0);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-indigo-50 animate-fadeIn">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>
        <div>
          <h3 className="text-lg font-black text-slate-800 tracking-tight">Multi-Route Intelligence</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Compare Live Flow Options</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex gap-2 bg-slate-50 p-1.5 rounded-2xl">
          <select 
            className="flex-1 bg-transparent border-none text-sm font-bold text-slate-700 px-3 outline-none"
            value={dest}
            onChange={(e) => setDest(e.target.value)}
          >
            {udaipurLocations.filter(l => l.name !== "City Palace").map(l => (
              <option key={l.id} value={l.name}>{l.name}</option>
            ))}
          </select>
          <button 
            onClick={handleAskAI}
            disabled={loading}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-xs font-black tracking-widest hover:bg-indigo-700 disabled:opacity-50 transition-all active:scale-95 shadow-md"
          >
            {loading ? 'ANALYZING...' : 'PLAN'}
          </button>
        </div>

        {suggestion && (
          <div className="space-y-4 animate-fadeIn">
            {/* Option Tabs */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {suggestion.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedOption(i)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${
                    selectedOption === i 
                      ? 'bg-slate-900 border-slate-900 text-white scale-105 shadow-md' 
                      : 'bg-white border-slate-100 text-slate-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Selected Option Content */}
            {suggestion.options[selectedOption] && (
              <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black bg-indigo-600 text-white px-2 py-0.5 rounded-md uppercase">
                      {suggestion.options[selectedOption].safetyScore}% Safe
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-500">~{suggestion.options[selectedOption].estimatedTime}</span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {suggestion.options[selectedOption].path.map((step, i) => (
                    <React.Fragment key={i}>
                      <span className="text-[10px] font-bold bg-white px-3 py-1.5 rounded-lg border border-indigo-100 shadow-sm text-slate-700">{step}</span>
                      {i < suggestion.options[selectedOption].path.length - 1 && <span className="text-indigo-300 self-center">→</span>}
                    </React.Fragment>
                  ))}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed italic border-l-4 border-indigo-300 pl-3">
                  "{suggestion.options[selectedOption].reasoning}"
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
