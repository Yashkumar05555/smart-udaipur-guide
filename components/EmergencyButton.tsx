
import React, { useState } from 'react';

export const EmergencyButton: React.FC = () => {
  const [isActivating, setIsActivating] = useState(false);
  const [triggered, setTriggered] = useState(false);

  const handleSOS = () => {
    setIsActivating(true);
    // Simulate SOS activation
    setTimeout(() => {
      setTriggered(true);
      setIsActivating(false);
      // In a real app, this would send lat/lng to a server
      console.log("SOS Alert sent to Udaipur Authorities!");
    }, 2000);
  };

  if (triggered) {
    return (
      <div className="bg-red-600 text-white p-6 rounded-2xl shadow-xl flex flex-col items-center animate-pulse">
        <h3 className="text-xl font-bold mb-2">SOS ALERT ACTIVE</h3>
        <p className="text-center text-sm opacity-90">Police and nearby responders have been notified of your location. Stay where you are.</p>
        <button 
          onClick={() => setTriggered(false)}
          className="mt-4 bg-white text-red-600 px-6 py-2 rounded-full font-semibold"
        >
          Cancel SOS
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={handleSOS}
        disabled={isActivating}
        className={`w-24 h-24 rounded-full flex items-center justify-center text-white shadow-2xl transition-all active:scale-95 ${
          isActivating ? 'bg-red-400 scale-110' : 'bg-red-600 hover:bg-red-700'
        }`}
      >
        <span className="text-2xl font-black">{isActivating ? '...' : 'SOS'}</span>
      </button>
      <p className="mt-3 text-red-600 font-bold text-sm tracking-wide">ONE-TAP EMERGENCY</p>
    </div>
  );
};
