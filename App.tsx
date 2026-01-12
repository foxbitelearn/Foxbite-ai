import React, { useState } from 'react';
import { Header } from './components/Header';
import { ChatInterface } from './components/ChatInterface';
import { IntroScreen } from './components/IntroScreen';
import { initChatSession } from './services/gemini';

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);

  const handleStart = (name: string) => {
    initChatSession(name);
    setHasStarted(true);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#F0F2F5] text-gray-900 overflow-hidden relative">
      {/* Background Gradient Mesh (Subtle & Professional) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
         <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
         <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
         <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-60 animate-blob animation-delay-4000"></div>
      </div>

      <div className="z-10 flex flex-col h-full max-w-2xl mx-auto w-full bg-white/60 shadow-2xl backdrop-blur-2xl border-x border-white/40 sm:my-6 sm:rounded-[2.5rem] sm:h-[calc(100vh-3rem)] transition-all duration-700 overflow-hidden">
        
        {!hasStarted ? (
          <IntroScreen onStart={handleStart} />
        ) : (
          <>
            <Header />
            <main className="flex-1 overflow-hidden relative flex flex-col">
              <ChatInterface />
            </main>
          </>
        )}
      </div>
    </div>
  );
}