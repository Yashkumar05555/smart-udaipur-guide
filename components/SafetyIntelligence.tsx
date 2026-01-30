
import React from 'react';
import { BroadcastAlert, CityWeather, CrowdLevel } from '../types';

interface SafetyIntelligenceProps {
  alerts: BroadcastAlert[];
  weather: CityWeather;
  currentCity: string;
}

export const SafetyIntelligence: React.FC<SafetyIntelligenceProps> = ({ alerts, weather, currentCity }) => {
  const cityAlerts = alerts.filter(a => a.message.toLowerCase().includes(currentCity.toLowerCase()));
  
  const calculateRisk = () => {
    let risk = 20; // Base safety
    if (weather.condition === 'Heatwave') risk += 40;
    if (weather.condition === 'Storm' || weather.condition === 'Rain') risk += 30;
    if (weather.temp > 38) risk += 20;
    return Math.min(risk, 100);
  };

  const riskScore = calculateRisk();
  const getRiskLabel = (score: number) => {
    if (score < 40) return { label: 'Optimal', color: 'text-emerald-500', bg: 'bg-emerald-50' };
    if (score < 70) return { label: 'Caution', color: 'text-amber-500', bg: 'bg-amber-50' };
    return { label: 'High Risk', color: 'text-rose-500', bg: 'bg-rose-50' };
  };

  const risk = getRiskLabel(riskScore);

  return (
    <div className="space-y-4">
      {/* Official Broadcast Marquee */}
      {cityAlerts.length > 0 && (
        <div className={`flex items-center gap-3 p-3 rounded-2xl overflow-hidden border ${
          cityAlerts[0].severity === 'Critical' ? 'bg-rose-600 border-rose-700 text-white' : 'bg-slate-900 border-slate-800 text-white shadow-xl'
        }`}>
          <div className="flex-shrink-0 bg-white/20 p-1.5 rounded-lg">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          </div>
          <div className="flex-1 whitespace-nowrap overflow-hidden">
            <p className="text-[10px] font-black uppercase tracking-widest animate-marquee inline-block mr-8">
              {cityAlerts[0].title}: {cityAlerts[0].message}
            </p>
          </div>
        </div>
      )}

      {/* Weather + Crowd Risk Matrix */}
      <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex justify-between items-center">
        <div className="flex gap-4 items-center">
           <div className={`w-12 h-12 rounded-2xl ${risk.bg} flex items-center justify-center text-xl`}>
             {weather.condition === 'Clear' && '☀️'}
             {weather.condition === 'Heatwave' && '🔥'}
             {weather.condition === 'Rain' && '🌧️'}
             {weather.condition === 'Haze' && '🌫️'}
           </div>
           <div>
             <h4 className="text-sm font-bold text-slate-800">{weather.temp}°C • {weather.condition}</h4>
             <p className="text-[10px] text-slate-400 font-bold uppercase">Condition</p>
           </div>
        </div>
        
        <div className="text-right">
          <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${risk.bg} ${risk.color}`}>
            {risk.label}
          </span>
          <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Safety Index: {100 - riskScore}%</p>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 15s linear infinite;
        }
      `}</style>
    </div>
  );
};
