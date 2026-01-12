import React, { useState, useRef, useEffect } from 'react';
import { sendMessageStream } from '../services/gemini';
import { Message } from '../types';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { INITIAL_GREETING } from '../constants';
import { GenerateContentResponse } from '@google/genai';

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'model',
      text: INITIAL_GREETING,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{ url: string; base64: string; mimeType: string } | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, selectedImage]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        // Extract base64 data (remove "data:image/jpeg;base64," prefix)
        const base64Data = result.split(',')[1];
        setSelectedImage({
          url: result,
          base64: base64Data,
          mimeType: file.type
        });
        // Focus input after selecting image
        inputRef.current?.focus();
      };
      reader.readAsDataURL(file);
    }
    // Reset file input so same file can be selected again if needed
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage)) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      image: selectedImage?.url,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    
    // Cache values for API call
    const currentInput = input;
    const currentImage = selectedImage ? { data: selectedImage.base64, mimeType: selectedImage.mimeType } : undefined;

    // Reset UI state immediately
    setInput('');
    setSelectedImage(null);
    setIsTyping(true);

    try {
      const stream = await sendMessageStream(currentInput, currentImage);
      
      let fullResponseText = '';
      const responseId = (Date.now() + 1).toString();
      
      // Initialize the model message immediately
      setMessages(prev => [
        ...prev,
        {
          id: responseId,
          role: 'model',
          text: '',
          timestamp: new Date(),
        }
      ]);

      for await (const chunk of stream) {
        const contentResponse = chunk as GenerateContentResponse;
        const textChunk = contentResponse.text || '';
        fullResponseText += textChunk;
        
        setMessages(prev => 
          prev.map(msg => 
            msg.id === responseId 
              ? { ...msg, text: fullResponseText } 
              : msg
          )
        );
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'model',
          text: "Sorry aliya, connection scene aanu. Onnu koodi try cheyyo? 🤕",
          timestamp: new Date(),
        }
      ]);
    } finally {
      setIsTyping(false);
      if (window.innerWidth > 768) {
        inputRef.current?.focus();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F0F2F5]/50">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto pt-24 pb-4 px-4 sm:px-6 space-y-2">
        {messages.map((msg, index) => (
          <MessageBubble 
            key={msg.id} 
            message={msg} 
            isLatest={index === messages.length - 1} 
          />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} className="h-2" />
      </div>

      {/* Input Area */}
      <div className="bg-white/90 backdrop-blur-xl border-t border-gray-100 z-20 flex flex-col">
        {/* Image Preview Area */}
        {selectedImage && (
            <div className="px-4 pt-4 pb-2 flex animate-fade-in-up">
                <div className="relative group">
                    <img 
                        src={selectedImage.url} 
                        alt="Preview" 
                        className="h-20 w-20 object-cover rounded-xl border border-gray-200 shadow-sm"
                    />
                    <button 
                        onClick={removeImage}
                        className="absolute -top-2 -right-2 bg-gray-800 text-white rounded-full p-1 shadow-md hover:bg-gray-600 transition-colors"
                    >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </div>
        )}

        <div className="p-4 pt-2">
            <div className="flex items-end gap-2 max-w-full mx-auto">
            
            <input 
                type="file" 
                ref={fileInputRef}
                className="hidden" 
                accept="image/*"
                onChange={handleFileSelect}
            />

            <button 
                onClick={() => fileInputRef.current?.click()}
                className={`
                    p-3 rounded-full transition-colors mb-1
                    ${selectedImage ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'}
                `}
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
            </button>

            <div className="flex-1 bg-gray-100 rounded-[1.5rem] flex items-center px-2 py-1 focus-within:ring-2 focus-within:ring-blue-100 focus-within:bg-white transition-all duration-200 border border-transparent focus-within:border-blue-200 min-h-[50px]">
                <textarea
                    ref={inputRef as any}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                    placeholder={selectedImage ? "Add a caption..." : "Message..."}
                    className="flex-1 bg-transparent px-4 py-3 outline-none text-gray-900 placeholder-gray-500 text-[15px] font-medium resize-none max-h-32"
                    rows={1}
                    disabled={isTyping}
                    style={{ height: 'auto', minHeight: '44px' }}
                />
                {(input.trim() || selectedImage) && !isTyping && (
                    <button
                    onClick={handleSend}
                    className="p-2 mb-1 bg-blue-600 rounded-full text-white hover:bg-blue-700 shadow-sm transition-all animate-fade-in-up self-end"
                    >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    </button>
                )}
            </div>
            
            {(!input.trim() && !selectedImage || isTyping) && (
                <div className="w-10 h-10 mb-1 flex items-center justify-center text-gray-400">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
                </div>
            )}
            </div>
            
            <p className="text-[10px] text-center text-gray-400 mt-2 font-medium tracking-wide opacity-80">
              Foxbite AI can make mistakes. Verify important info.
            </p>
        </div>
      </div>
    </div>
  );
};