
import React, { useState, useMemo } from 'react';
import { IndiaLocation, CrowdLevel, AppTheme } from '../types';
import { SmartMap } from './SmartMap';

interface MapExplorerProps {
  locations: IndiaLocation[];
  selectedCity: string;
  onCityChange: (city: string) => void;
  cities: string[];
  theme: AppTheme;
}

export const MapExplorer: React.FC<MapExplorerProps> = ({ 
  locations, 
  selectedCity, 
  onCityChange, 
  cities,
  theme 
}) => {
  const [selectedLocation, setSelectedLocation] = useState<IndiaLocation | null>(null);
  const [filter, setFilter] = useState<'All' | 'Landmark' | 'Hotel'>('All');
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = useMemo(() => {
    return locations.filter(loc => {
      const matchesFilter = filter === 'All' || loc.category === filter;
      const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [locations, filter, searchQuery]);

  return (
    <div className="relative w-full h-[calc(100vh-100px)] overflow-hidden animate-fadeIn bg-slate-50">
      <div className="absolute top-4 left-4 right-4 z-20 space-y-3">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input 
              type="text"
              placeholder="Search landmarks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/95 backdrop-blur-xl border border-white/50 rounded-2xl px-10 py-3.5 text-sm shadow-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            <svg className="w-4 h-4 absolute left-4 top-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <button 
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`px-4 rounded-2xl backdrop-blur-xl border transition-all flex items-center justify-center shadow-2xl active:scale-90 ${
              showHeatmap ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/95 border-white/50 text-slate-600'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
          {['All', 'Landmark', 'Hotel'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg transition-all border whitespace-nowrap ${
                filter === cat 
                  ? 'bg-slate-900 border-slate-900 text-white scale-105' 
                  : 'bg-white/95 border-white/50 text-slate-500 hover:text-slate-900 hover:bg-white'
              }`}
            >
              {cat}s
            </button>
          ))}
        </div>
      </div>

      <div className="w-full h-full p-2 pt-32">
        <SmartMap 
          locations={filteredLocations} 
          onSelect={setSelectedLocation} 
          activeId={selectedLocation?.id}
          showHeatmap={showHeatmap}
        />
      </div>

      {selectedLocation && (
        <div className="absolute bottom-6 left-6 right-6 z-40 animate-slideUp">
          <div className={`${theme === 'midnight' ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-white text-slate-900'} rounded-[3rem] p-7 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-t-[6px] border-indigo-600 relative overflow-hidden backdrop-blur-md`}>
            <button 
              onClick={() => setSelectedLocation(null)}
              className="absolute top-5 right-7 w-8 h-8 rounded-full bg-slate-100/50 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
            >
              ✕
            </button>

            <div className="flex gap-5 items-start mb-6">
              <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-2xl flex-shrink-0 border-2 border-white">
                <img src={selectedLocation.image} className="w-full h-full object-cover" alt={selectedLocation.name} />
              </div>
              <div className="flex-1 pt-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[8px] font-black bg-indigo-600 text-white px-2 py-0.5 rounded-full uppercase tracking-widest">Live Flow: {selectedLocation.crowdLevel}</span>
                </div>
                <h3 className="text-2xl font-black leading-tight tracking-tight">{selectedLocation.name}</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-0.5">{selectedLocation.city}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-7">
              <div className="bg-slate-50/50 backdrop-blur-sm p-4 rounded-3xl border border-slate-100">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">Peak Safety Time</p>
                <p className="text-sm font-black text-indigo-600">{selectedLocation.bestTimeVisited}</p>
              </div>
              <div className="bg-slate-50/50 backdrop-blur-sm p-4 rounded-3xl border border-slate-100">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">Queue Estimation</p>
                <p className="text-sm font-black text-slate-800">{selectedLocation.waitingTime || 'Immediate'}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-slate-900 text-white py-4.5 rounded-[1.5rem] font-black text-sm shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-2">
                <span>RESERVE & NAVIGATE</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
