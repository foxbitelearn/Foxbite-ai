import React, { useState } from 'react';
import { APP_NAME } from '../constants';

interface IntroScreenProps {
  onStart: (name: string) => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (code !== '1036') {
      setError('Invalid Foxcode. Please enter the correct code.');
      return;
    }
    onStart(name.trim());
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white/70 backdrop-blur-md overflow-y-auto">
      <div className="relative">
        <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 rounded-full"></div>
        <div className="relative w-24 h-24 bg-blue-600 rounded-[2rem] flex items-center justify-center mb-6 shadow-xl shadow-blue-600/20 animate-bounce-slow">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
             <path d="M12 2L3 12H9L8 22L17 12H11L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      
      <h1 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">{APP_NAME}</h1>
      <p className="text-gray-500 text-sm mb-8 font-medium">Made by students, for students.</p>
      
      <form onSubmit={handleSubmit} className="w-full max-w-xs flex flex-col gap-4">
        <div>
          <input
            type="text"
            value={name}
            onChange={(e) => {
                setName(e.target.value);
                setError('');
            }}
            placeholder="Your Name"
            className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-center placeholder-gray-400 font-medium"
          />
        </div>
        
        <div>
          <input
            type="password"
            inputMode="numeric"
            value={code}
            onChange={(e) => {
                setCode(e.target.value);
                setError('');
            }}
            placeholder="Foxcode"
            className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-center placeholder-gray-400 font-medium tracking-widest"
          />
        </div>

        {error && (
          <p className="text-red-500 text-xs font-medium animate-pulse">{error}</p>
        )}

        <button 
          type="submit"
          className="group relative inline-flex items-center justify-center w-full py-3.5 mt-2 text-base font-semibold text-white bg-blue-600 rounded-xl overflow-hidden transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 active:scale-95 shadow-md"
        >
          <span className="relative z-10">Enter Foxbite</span>
        </button>
      </form>
      
      <p className="mt-8 text-[10px] text-gray-400 font-semibold tracking-widest uppercase">Foxbite Learning</p>
    </div>
  );
};