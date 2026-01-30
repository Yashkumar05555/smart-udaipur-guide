
import React, { useEffect, useState } from 'react';
import { IndiaLocation, CrowdLevel } from '../types';

interface SmartMapProps {
  locations: IndiaLocation[];
  onSelect: (loc: IndiaLocation) => void;
  activeId?: string;
  showHeatmap?: boolean;
}

const getCrowdColor = (level: CrowdLevel) => {
  switch (level) {
    case 'Low': return 'fill-emerald-500';
    case 'Moderate': return 'fill-amber-500';
    case 'High': return 'fill-rose-500';
    default: return 'fill-slate-400';
  }
};

const getHeatmapColor = (level: CrowdLevel) => {
  switch (level) {
    case 'Low': return 'rgba(16, 185, 129, 0.2)';
    case 'Moderate': return 'rgba(245, 158, 11, 0.3)';
    case 'High': return 'rgba(239, 68, 68, 0.4)';
    default: return 'transparent';
  }
};

// Map projection helper for Udaipur/India scale
const project = (lat: number, lng: number) => {
  // Rough projection centered on Udaipur (~24.58, 73.71)
  const x = (lng - 73.65) * 1200; 
  const y = (24.62 - lat) * 1500;
  return { x, y };
};

export const SmartMap: React.FC<SmartMapProps> = ({ locations, onSelect, activeId, showHeatmap = true }) => {
  const [userPos, setUserPos] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (pos) => setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => console.warn("Location error:", err),
        { enableHighAccuracy: true }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  const projectedUser = userPos ? project(userPos.lat, userPos.lng) : null;

  return (
    <div className="relative w-full h-full bg-slate-50 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-inner">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 bg-[#f8fafc] pointer-events-none opacity-50" 
           style={{ backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="marker-glow">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Heatmap Layer */}
        {showHeatmap && locations.map((loc) => {
          const { x, y } = project(loc.lat, loc.lng);
          return (
            <circle 
              key={`heat-${loc.id}`}
              cx={x} 
              cy={y} 
              r={loc.crowdLevel === 'High' ? 15 : 10} 
              fill={getHeatmapColor(loc.crowdLevel)}
              className="animate-pulse"
            />
          );
        })}

        {/* Path Grid (Decorative) */}
        <line x1="0" y1="50" x2="100" y2="50" stroke="#cbd5e1" strokeWidth="0.1" strokeDasharray="1,1" />
        <line x1="50" y1="0" x2="50" y2="100" stroke="#cbd5e1" strokeWidth="0.1" strokeDasharray="1,1" />

        {/* Location Markers */}
        {locations.map((loc) => {
          const { x, y } = project(loc.lat, loc.lng);
          const isActive = activeId === loc.id;
          
          return (
            <g 
              key={loc.id} 
              onClick={() => onSelect(loc)}
              className="cursor-pointer transition-transform duration-500 hover:scale-110 origin-center"
            >
              <circle 
                cx={x} 
                cy={y} 
                r={isActive ? 3.5 : 2.5} 
                className={`${getCrowdColor(loc.crowdLevel)} shadow-xl`} 
                filter={isActive ? "url(#marker-glow)" : ""}
              />
              <text 
                x={x} 
                y={y - 4} 
                fontSize="1.6" 
                textAnchor="middle" 
                className="fill-slate-800 font-black select-none pointer-events-none uppercase tracking-tighter"
                style={{ paintOrder: 'stroke', stroke: '#fff', strokeWidth: '0.5px' }}
              >
                {loc.name}
              </text>
            </g>
          );
        })}

        {/* User Live Location Marker */}
        {projectedUser && (
          <g>
            <circle 
              cx={projectedUser.x} 
              cy={projectedUser.y} 
              r="4" 
              fill="rgba(59, 130, 246, 0.2)" 
              className="animate-ping"
            />
            <circle 
              cx={projectedUser.x} 
              cy={projectedUser.y} 
              r="1.8" 
              fill="#3b82f6" 
              stroke="white" 
              strokeWidth="0.5"
            />
          </g>
        )}
      </svg>

      {/* Floating Controls */}
      <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-2xl border border-white/50 space-y-2 pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Live: You</span>
        </div>
        <div className="border-t border-slate-100 my-1 pt-1">
          <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest mb-1">Density Flow</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[9px] font-bold text-slate-600">Low</span>
            <div className="w-2 h-2 rounded-full bg-rose-500" />
            <span className="text-[9px] font-bold text-slate-600">High</span>
          </div>
        </div>
      </div>
    </div>
  );
};
