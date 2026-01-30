
import React from 'react';
import { UserState, AppTheme, AppLanguage } from '../types';

interface DashboardProps {
  user: UserState;
  onUpdateUser: (updates: Partial<UserState>) => void;
  onLogout: () => void;
}

const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' }
];

const THEMES: { id: AppTheme; name: string; colors: string }[] = [
  { id: 'heritage', name: 'Heritage Blue', colors: 'bg-[#003366]' },
  { id: 'midnight', name: 'Midnight Dark', colors: 'bg-slate-900' },
  { id: 'vibrant', name: 'Vibrant Bharat', colors: 'bg-orange-500' }
];

export const Dashboard: React.FC<DashboardProps> = ({ user, onUpdateUser, onLogout }) => {
  return (
    <div className="p-6 space-y-8 animate-fadeIn pb-32">
      {/* Profile Header */}
      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-3xl mb-4 border-4 border-white shadow-md">
            {user.name?.charAt(0) || 'U'}
          </div>
          <h2 className="text-2xl font-bold text-slate-800">{user.name}</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Premium Explorer</p>
          
          <div className="grid grid-cols-3 gap-8 mt-8 w-full border-t border-slate-50 pt-6">
            <div className="text-center">
              <p className="text-lg font-black text-slate-900">12</p>
              <p className="text-[8px] text-slate-400 font-bold uppercase">Cities</p>
            </div>
            <div className="text-center border-x border-slate-50">
              <p className="text-lg font-black text-slate-900">4</p>
              <p className="text-[8px] text-slate-400 font-bold uppercase">Bookings</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-black text-slate-900">85</p>
              <p className="text-[8px] text-slate-400 font-bold uppercase">Safe Pts</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full -translate-y-1/2 translate-x-1/2" />
      </div>

      {/* Theme Selection */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-800 px-2 uppercase tracking-wider">Interface Mode</h3>
        <div className="grid grid-cols-3 gap-3">
          {THEMES.map(theme => (
            <button
              key={theme.id}
              onClick={() => onUpdateUser({ theme: theme.id })}
              className={`p-4 rounded-3xl border-2 transition-all flex flex-col items-center gap-2 ${
                user.theme === theme.id ? 'border-indigo-600 bg-indigo-50/30' : 'border-slate-100 bg-white'
              }`}
            >
              <div className={`w-8 h-8 rounded-full ${theme.colors} shadow-sm`} />
              <span className="text-[9px] font-bold text-slate-600">{theme.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Language Selection */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-800 px-2 uppercase tracking-wider">Native Language</h3>
        <div className="bg-white rounded-[2rem] p-2 shadow-sm border border-slate-100">
          <div className="grid grid-cols-2 gap-1">
            {LANGUAGES.map(lang => (
              <button
                key={lang.code}
                onClick={() => onUpdateUser({ language: lang.code as AppLanguage })}
                className={`px-4 py-4 rounded-2xl text-sm font-bold transition-all flex justify-between items-center ${
                  user.language === lang.code ? 'bg-slate-900 text-white shadow-lg' : 'bg-transparent text-slate-500 hover:bg-slate-50'
                }`}
              >
                <span>{lang.name}</span>
                <span className={`text-[10px] opacity-60 ${user.language === lang.code ? 'text-indigo-400' : ''}`}>
                  {lang.native}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Booking History */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-2">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Recent Stays</h3>
          <button className="text-[10px] font-bold text-indigo-600">View All</button>
        </div>
        <div className="space-y-3">
          {[
            { hotel: 'Taj Lake Palace', city: 'Udaipur', date: 'Oct 12, 2024', status: 'Completed' },
            { hotel: 'Rambagh Palace', city: 'Jaipur', date: 'Dec 05, 2024', status: 'Upcoming' }
          ].map((booking, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-100 flex justify-between items-center">
              <div className="flex gap-3 items-center">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">🏛️</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">{booking.hotel}</h4>
                  <p className="text-[10px] text-slate-400">{booking.city} • {booking.date}</p>
                </div>
              </div>
              <span className={`text-[9px] font-black px-2 py-1 rounded-md uppercase ${
                booking.status === 'Upcoming' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
              }`}>
                {booking.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Danger Zone */}
      <div className="pt-4">
        <button 
          onClick={onLogout}
          className="w-full bg-rose-50 text-rose-600 py-4 rounded-[2rem] font-bold text-sm border border-rose-100 shadow-sm active:scale-95 transition-all"
        >
          LOGOUT FROM PASSPORT
        </button>
      </div>
    </div>
  );
};
