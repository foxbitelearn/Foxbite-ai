import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  isLatest: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isLatest }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-3 animate-fade-in-up`}>
      <div
        className={`
          relative max-w-[85%] px-4 py-2.5 text-[15px] shadow-sm flex flex-col gap-2
          ${isUser 
            ? 'bg-blue-600 text-white rounded-2xl rounded-tr-none user-bubble' 
            : 'bg-white text-gray-900 border border-gray-100 rounded-2xl rounded-tl-none model-bubble'
          }
        `}
      >
        {/* Render Image if exists */}
        {message.image && (
          <div className="rounded-xl overflow-hidden mb-1 mt-1">
            <img 
              src={message.image} 
              alt="User uploaded" 
              className="w-full h-auto max-h-[300px] object-cover"
              loading="lazy"
            />
          </div>
        )}

        {/* Render Text Content */}
        {message.text && (
          <div className="markdown-content font-normal tracking-wide">
            <ReactMarkdown
              remarkPlugins={[remarkMath, remarkGfm]}
              rehypePlugins={[rehypeKatex]}
              components={{
                a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} />
              }}
            >
              {message.text}
            </ReactMarkdown>
          </div>
        )}
        
        {/* Timestamp */}
        <div className={`text-[9px] mt-0 flex ${isUser ? 'justify-end text-blue-100/70' : 'justify-start text-gray-400'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};