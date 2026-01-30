
import React, { useState } from 'react';
import { IndiaLocation } from '../types';
import { INDIA_LOCATIONS, CITIES } from '../constants';

interface HotelBookingProps {
  initialCity?: string;
}

export const HotelBooking: React.FC<HotelBookingProps> = ({ initialCity = 'All' }) => {
  const [filterCity, setFilterCity] = useState(initialCity);
  const [selectedHotel, setSelectedHotel] = useState<IndiaLocation | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [booked, setBooked] = useState(false);

  const hotels = INDIA_LOCATIONS.filter(l => 
    l.category === 'Hotel' && (filterCity === 'All' || l.city === filterCity)
  );

  const handleBook = () => {
    setIsBooking(true);
    setTimeout(() => {
      setIsBooking(false);
      setBooked(true);
    }, 1500);
  };

  if (booked) {
    return (
      <div className="bg-white rounded-3xl p-8 text-center space-y-4 shadow-xl border border-emerald-100 animate-fadeIn m-4">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">✓</div>
        <h3 className="text-2xl font-bold text-slate-800">Booking Confirmed!</h3>
        <p className="text-sm text-slate-500">Your stay at <strong>{selectedHotel?.name}</strong> in {selectedHotel?.city} is secured.</p>
        <button 
          onClick={() => { setBooked(false); setSelectedHotel(null); }}
          className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold shadow-lg"
        >Back to Discovery</button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="px-4 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Best Stays in India</h2>
          <span className="text-[10px] font-black bg-indigo-600 text-white px-3 py-1 rounded-full uppercase">Premium Only</span>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button 
            onClick={() => setFilterCity('All')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${filterCity === 'All' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-400 border border-slate-100'}`}
          >All Cities</button>
          {CITIES.map(c => (
            <button 
              key={c}
              onClick={() => setFilterCity(c)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${filterCity === c ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-400 border border-slate-100'}`}
            >{c}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 px-4 pb-24">
        {hotels.map(hotel => (
          <div key={hotel.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 group">
            <div className="relative h-56 w-full overflow-hidden">
              <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-indigo-600 shadow-sm">{hotel.city}</div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
                <span className="text-amber-500">★</span>
                <span className="text-[10px] font-bold text-slate-800">{hotel.rating}</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-800">{hotel.name}</h3>
                <div className="text-right">
                  <span className="text-lg font-black text-slate-900">₹{hotel.price?.toLocaleString()}</span>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Per Night</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-6">
                 <div className="space-y-1">
                   <p className="text-[10px] font-bold text-slate-400 uppercase">Live Occupancy</p>
                   <div className="flex items-center gap-2">
                     <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-indigo-500" style={{ width: `${hotel.occupancy}%` }}></div>
                     </div>
                     <span className="text-[10px] font-bold text-indigo-600">{hotel.occupancy}%</span>
                   </div>
                 </div>
                 <button 
                  onClick={() => setSelectedHotel(hotel)}
                  className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md hover:bg-slate-800 active:scale-95"
                 >Book Stay</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedHotel && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-8 space-y-6 animate-slideUp">
            <div className="flex justify-between items-center">
              <h4 className="text-xl font-bold text-slate-800">India Heritage Passport</h4>
              <button onClick={() => setSelectedHotel(null)} className="text-slate-400">✕</button>
            </div>
            <div className="flex gap-4 items-center p-4 bg-slate-50 rounded-2xl">
              <img src={selectedHotel.image} className="w-14 h-14 rounded-xl object-cover" />
              <div>
                <p className="font-bold text-slate-800">{selectedHotel.name}</p>
                <p className="text-xs text-slate-500">{selectedHotel.city}, India</p>
              </div>
            </div>
            <div className="pt-4 flex justify-between items-center border-t border-slate-100">
               <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Total Quote</p>
                  <p className="text-2xl font-black text-slate-900">₹{selectedHotel.price?.toLocaleString()}</p>
               </div>
               <button onClick={handleBook} disabled={isBooking} className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-xl">
                 {isBooking ? 'Securing...' : 'Confirm Stay'}
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
