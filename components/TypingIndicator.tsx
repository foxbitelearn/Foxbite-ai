import React from 'react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex w-full justify-start mb-4 animate-fade-in-up">
      <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1.5 h-10">
        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full typing-dot"></div>
        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full typing-dot"></div>
        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full typing-dot"></div>
      </div>
    </div>
  );
};