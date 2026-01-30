
import React, { useState } from 'react';
import { registerUser, loginUser } from '../services/authService';
import { UserState, AppTheme, AppLanguage } from '../types';

interface AuthProps {
  onAuthSuccess: (user: UserState) => void;
}

export const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      if (isLogin) {
        const user = loginUser(email, password);
        // Added missing UserState properties to satisfy the onAuthSuccess signature
        onAuthSuccess({ 
          isLoggedIn: true, 
          name: user.name, 
          location: null,
          selectedCity: 'Udaipur',
          theme: (localStorage.getItem('app_theme') as AppTheme) || 'heritage',
          language: (localStorage.getItem('app_lang') as AppLanguage) || 'en'
        });
      } else {
        if (!name) throw new Error("Name is required");
        registerUser(name, email, password);
        setMessage("Account created! Please login.");
        setIsLogin(true);
        setName('');
        setPassword('');
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen heritage-gradient flex items-center justify-center p-6">
      <div className="w-full max-w-sm bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-fadeIn">
        <div className="p-8 pb-4 text-center">
          <h1 className="text-3xl font-black tracking-tight text-slate-800">
            SMART <span className="gold-accent">UDAIPUR</span>
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 mt-1">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 pt-2 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 text-xs p-3 rounded-xl border border-red-100 font-medium">
              {error}
            </div>
          )}
          {message && (
            <div className="bg-emerald-50 text-emerald-600 text-xs p-3 rounded-xl border border-emerald-100 font-medium">
              {message}
            </div>
          )}

          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                placeholder="Maharana Pratap"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="visitor@udaipur.com"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-slate-800 transition-all active:scale-95 mt-4"
          >
            {isLogin ? 'SIGN IN' : 'GET STARTED'}
          </button>

          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => { setIsLogin(!isLogin); setError(''); setMessage(''); }}
              className="text-xs font-bold text-indigo-600 hover:underline"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
            </button>
          </div>
        </form>

        <div className="p-6 bg-slate-50 text-center border-t border-slate-100">
           <p className="text-[10px] text-slate-400 font-medium">By continuing, you agree to Udaipur Smart City Terms & Privacy Policy.</p>
        </div>
      </div>
    </div>
  );
};
