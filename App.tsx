
import React, { useState, useEffect } from 'react';
import { INDIA_LOCATIONS, CITIES, SERVICE_LOCATIONS, CITY_WEATHER, GLOBAL_ALERTS } from './constants';
import { IndiaLocation, UserState, AppLanguage, AppTheme } from './types';
import { EmergencyButton } from './components/EmergencyButton';
import { GeminiAssistant } from './components/GeminiAssistant';
import { Auth } from './components/Auth';
import { getSession, logoutUser } from './services/authService';
import { HotelBooking } from './components/HotelBooking';
import { Dashboard } from './components/Dashboard';
import { SafetyIntelligence } from './components/SafetyIntelligence';
import { MapExplorer } from './components/MapExplorer';

const TRANSLATIONS: Record<AppLanguage, any> = {
  en: {
    welcome: "Hello",
    explore: "Explore",
    flow: "Live Map",
    safety: "Safety",
    stays: "Stays",
    account: "Account",
    discover: "Discover India",
    live: "Live",
    logout: "Logout",
    bestTime: "Optimal Window"
  },
  hi: {
    welcome: "नमस्ते",
    explore: "खोजें",
    flow: "लाइव मैप",
    safety: "सुरक्षा",
    stays: "ठहराव",
    account: "खाता",
    discover: "भारत की खोज करें",
    live: "लाइव",
    logout: "लॉगआउट",
    bestTime: "सही समय"
  },
  mr: {
    welcome: "नमस्कार",
    explore: "शोधा",
    flow: "थेट नकाशा",
    safety: "सुरक्षा",
    stays: "वास्तव्य",
    account: "खाते",
    discover: "भारत शोधा",
    live: "थेट",
    logout: "लॉगआउट",
    bestTime: "योग्य वेळ"
  },
  bn: {
    welcome: "হ্যালো",
    explore: "অন্বেষণ",
    flow: "লাইভ ম্যাপ",
    safety: "নিরাপত্তা",
    stays: "থাকা",
    account: "অ্যাকাউন্ট",
    discover: "ভারত আবিষ্কার করুন",
    live: "লাইভ",
    logout: "লগআউট",
    bestTime: "সেরা সময়"
  }
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'safety' | 'stays' | 'dashboard'>('home');
  const [selectedCity, setSelectedCity] = useState('Udaipur');
  const [user, setUser] = useState<UserState>({ 
    isLoggedIn: false, 
    name: null, 
    location: null,
    selectedCity: 'Udaipur',
    theme: 'heritage',
    language: 'en'
  });

  useEffect(() => {
    const session = getSession();
    if (session) {
      setUser(session);
    }
  }, []);

  const t = (key: string) => TRANSLATIONS[user.language]?.[key] || TRANSLATIONS['en'][key];

  const handleUpdateUser = (updates: Partial<UserState>) => {
    const newUser = { ...user, ...updates };
    setUser(newUser);
    if (updates.theme) localStorage.setItem('app_theme', updates.theme);
    if (updates.language) localStorage.setItem('app_lang', updates.language);
  };

  const getThemeClasses = () => {
    switch (user.theme) {
      case 'midnight': return 'bg-slate-950 text-slate-100';
      case 'vibrant': return 'bg-orange-50 text-slate-900';
      default: return 'bg-slate-50 text-slate-900';
    }
  };

  const getHeaderGradient = () => {
    switch (user.theme) {
      case 'midnight': return 'bg-slate-900';
      case 'vibrant': return 'bg-gradient-to-r from-orange-500 to-rose-500';
      default: return 'heritage-gradient';
    }
  };

  if (!user.isLoggedIn) {
    return <Auth onAuthSuccess={(u) => setUser({ ...u, selectedCity: 'Udaipur', theme: 'heritage', language: 'en' })} />;
  }

  const currentWeather = CITY_WEATHER[selectedCity] || { temp: 25, condition: 'Clear', humidity: 50 };

  return (
    <div className={`max-w-md mx-auto min-h-screen flex flex-col pb-24 relative overflow-x-hidden transition-colors duration-500 ${getThemeClasses()}`}>
      {/* Header - Only visible on non-map screens for max map space */}
      {activeTab !== 'map' && (
        <header className={`p-6 ${getHeaderGradient()} text-white flex justify-between items-center rounded-b-[2.5rem] shadow-lg sticky top-0 z-50`}>
          <div onClick={() => setActiveTab('home')} className="cursor-pointer">
            <h1 className="text-2xl font-black tracking-tight leading-none">BHARAT <span className="gold-accent">GUIDE</span></h1>
            <p className="text-[10px] uppercase tracking-wider font-bold opacity-80 mt-1">{selectedCity} {t('live')}</p>
          </div>
          <div className="flex gap-2 items-center">
            <select 
              value={selectedCity} 
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-white/10 border-none text-[10px] font-bold rounded-full px-3 py-1.5 outline-none"
            >
              {CITIES.map(c => <option key={c} value={c} className="text-slate-900">{c}</option>)}
            </select>
          </div>
        </header>
      )}

      <main className="flex-1 animate-fadeIn">
        {activeTab === 'home' && (
          <div className="p-6 space-y-6">
            <SafetyIntelligence alerts={GLOBAL_ALERTS} weather={currentWeather} currentCity={selectedCity} />
            
            <div className={`${user.theme === 'midnight' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'} rounded-[2rem] p-6 shadow-sm border`}>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">{t('discover')}</h2>
                <button className="text-[10px] font-bold text-indigo-600">See All</button>
              </div>
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {INDIA_LOCATIONS.filter(l => l.city === selectedCity).map(loc => (
                  <div 
                    key={loc.id} 
                    onClick={() => { setActiveTab('map'); }}
                    className="min-w-[150px] h-48 bg-slate-200 rounded-3xl relative overflow-hidden flex-shrink-0 cursor-pointer group shadow-md"
                  >
                    <img src={loc.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={loc.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <p className="text-[8px] font-bold text-white/70 uppercase tracking-widest">{loc.city}</p>
                      <h3 className="text-xs font-bold text-white">{loc.name}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <GeminiAssistant />

            <div className="grid grid-cols-2 gap-4">
               <div onClick={() => setActiveTab('stays')} className={`${user.theme === 'midnight' ? 'bg-slate-800' : 'bg-slate-900'} p-6 rounded-[2rem] text-white shadow-xl cursor-pointer hover:scale-105 transition-transform`}>
                 <h3 className="text-lg font-bold gold-accent">{t('stays')}</h3>
                 <p className="text-[10px] opacity-60">Heritage Booking</p>
               </div>
               <div onClick={() => setActiveTab('safety')} className="bg-rose-600 p-6 rounded-[2rem] text-white shadow-xl cursor-pointer hover:scale-105 transition-transform">
                 <h3 className="text-lg font-bold">{t('safety')}</h3>
                 <p className="text-[10px] opacity-80">SOS & Support</p>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'map' && (
          <MapExplorer 
            locations={INDIA_LOCATIONS.filter(l => l.city === selectedCity)}
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
            cities={CITIES}
            theme={user.theme}
          />
        )}

        {activeTab === 'stays' && <HotelBooking initialCity={selectedCity} />}
        
        {activeTab === 'safety' && (
          <div className="p-6 flex flex-col items-center gap-12">
            <div className="text-center">
               <h2 className="text-2xl font-bold">National SOS Hub</h2>
               <p className="text-sm opacity-60">Connected to 112 Pan-India Centers</p>
            </div>
            <EmergencyButton />
            <div className="w-full space-y-4">
              {SERVICE_LOCATIONS.map(s => (
                <div key={s.id} className={`${user.theme === 'midnight' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'} p-4 rounded-2xl border flex justify-between items-center`}>
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center">🇮🇳</div>
                    <div>
                      <h4 className="font-bold text-sm">{s.name}</h4>
                      <p className="text-[10px] opacity-40">Govt Support</p>
                    </div>
                  </div>
                  <a href={`tel:${s.contact}`} className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold">DIAL {s.contact}</a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <Dashboard 
            user={user} 
            onUpdateUser={handleUpdateUser} 
            onLogout={() => { logoutUser(); window.location.reload(); }}
          />
        )}
      </main>

      {/* Nav Bar */}
      <nav className={`${user.theme === 'midnight' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'} fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md border-t p-4 pb-8 flex justify-around items-center z-50 rounded-t-[2.5rem] shadow-2xl transition-all`}>
        <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} label={t('explore')} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>} />
        <NavButton active={activeTab === 'map'} onClick={() => setActiveTab('map')} label={t('flow')} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
        <button onClick={() => setActiveTab('safety')} className={`w-14 h-14 -mt-10 rounded-full shadow-2xl flex items-center justify-center text-white transition-all ${activeTab === 'safety' ? 'bg-rose-600 scale-110' : 'bg-slate-900'}`}><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg></button>
        <NavButton active={activeTab === 'stays'} onClick={() => setActiveTab('stays')} label={t('stays')} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>} />
        <NavButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} label={t('account')} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>} />
      </nav>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out; }
        .animate-slideUp { animation: slideUp 0.3s ease-out; }
      `}</style>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; label: string; icon: any }> = ({ active, onClick, label, icon }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-indigo-600' : 'text-slate-400'}`}>
    {icon}
    <span className="text-[9px] font-black uppercase tracking-tighter">{label}</span>
  </button>
);

export default App;
