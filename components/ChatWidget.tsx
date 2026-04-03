'use client';

import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import Image from 'next/image';

type Message = {
  id: string;
  role: 'user' | 'assistant' | 'error';
  content: string;
};

const STORAGE_KEY = 'sigma-chat-history';

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-3 py-2 bg-gray-100 rounded-2xl rounded-bl-sm w-fit">
      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
    </div>
  );
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Show speech bubble after 1.5s, hide after 5s
  useEffect(() => {
    const showTimer = setTimeout(() => setShowBubble(true), 1500);
    const hideTimer = setTimeout(() => setShowBubble(false), 6500);
    return () => { clearTimeout(showTimer); clearTimeout(hideTimer); };
  }, []);

  // Rehydrate history from sessionStorage on mount
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: Message[] = JSON.parse(stored);
        setMessages(parsed.map((m) => ({ ...m, id: m.id ?? crypto.randomUUID() })));
      }
    } catch {
      // sessionStorage unavailable — proceed with empty history
    }
  }, []);

  // Persist history to sessionStorage on every update
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // sessionStorage unavailable — silent fail
    }
  }, [messages]);

  // Scroll to bottom when messages change or panel opens
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  function handleOpen() {
    setIsOpen((prev) => !prev);
    setShowBubble(false);
  }

  async function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { id: crypto.randomUUID(), role: 'user', content: trimmed };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages
            .filter((m) => m.role !== 'error')
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: 'error',
            content:
              "Sorry, I'm having trouble right now — try again or contact us at bap@swinburne.edu.au",
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: data.reply }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'error',
          content:
            "Sorry, I'm having trouble right now — try again or contact us at bap@swinburne.edu.au",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  }

  return (
    <>
      {/* Chat panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sigma — BAP Assistant"
          className="fixed bottom-32 right-6 w-[380px] max-h-[500px] flex flex-col rounded-2xl shadow-2xl overflow-hidden z-50 border border-gray-200"
          style={{ fontFamily: 'var(--font-geist-sans, sans-serif)' }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-[#1e2d4d]">
            <div className="flex-shrink-0">
              <Image src="/sigma-bot-transparent.png" alt="Sigma" width={36} height={36} className="w-9 h-9 object-contain" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-sm leading-tight">Sigma</p>
              <p className="text-blue-200 text-xs">BAP Assistant</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white transition-colors text-xl leading-none flex-shrink-0"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          {/* Message list */}
          <div
            aria-live="polite"
            aria-label="Chat messages"
            className="flex-1 overflow-y-auto px-4 py-4 bg-white space-y-3 min-h-0"
          >
            {messages.length === 0 && (
              <p className="text-center text-gray-400 text-sm mt-8">
                Hi! I&apos;m Sigma, your BAP assistant. Ask me anything about Beta Alpha Psi, membership, events, or accounting and finance.
              </p>
            )}

            {messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="bg-primary text-white text-sm px-4 py-2 rounded-2xl rounded-br-sm max-w-[80%] leading-relaxed">
                      {msg.content}
                    </div>
                  </div>
                );
              }
              if (msg.role === 'error') {
                return (
                  <div key={msg.id} className="flex justify-start">
                    <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-2 rounded-2xl rounded-bl-sm max-w-[80%] leading-relaxed">
                      {msg.content}
                    </div>
                  </div>
                );
              }
              return (
                <div key={msg.id} className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 text-sm px-4 py-2 rounded-2xl rounded-bl-sm max-w-[80%] leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <TypingIndicator />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <div className="flex items-center gap-2 px-3 py-3 bg-white border-t border-gray-100">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Sigma anything…"
              disabled={isLoading}
              className="flex-1 text-sm border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary disabled:opacity-50 bg-gray-50"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="flex-shrink-0 w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 translate-x-px -translate-y-px">
                <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Floating robot + speech bubble */}
      <div className="fixed bottom-4 right-4 z-50 flex items-end gap-2">

        {/* Speech bubble */}
        {showBubble && !isOpen && (
          <div className="mb-6 relative" style={{ animation: 'fadeSlideIn 0.4s ease-out' }}>
            <div className="bg-white border-2 border-primary rounded-2xl px-4 py-3 shadow-lg max-w-[180px]">
              <p className="text-primary font-bold text-sm leading-snug">Hi, I am Sigma, How can I help you?</p>
            </div>
            <div className="absolute right-[-10px] bottom-4 w-0 h-0"
              style={{ borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderLeft: '10px solid #8B1A2B' }}
            />
            <div className="absolute right-[-7px] bottom-[17px] w-0 h-0"
              style={{ borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: '9px solid white' }}
            />
          </div>
        )}


        {/* Robot button */}
        <button
          onClick={handleOpen}
          aria-label={isOpen ? 'Close Sigma chat' : 'Open Sigma chat'}
          className="w-24 h-24 flex items-center justify-center drop-shadow-xl group"
          style={{ animation: 'popUp 1.2s ease-out both' }}
        >
          {isOpen ? (
            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-lg">
              <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
              </svg>
            </div>
          ) : (
            <Image
              src="/sigma-bot-transparent.png"
              alt="Sigma chatbot"
              width={96}
              height={96}
              className="w-full h-full object-contain group-hover:[animation:wave_1.2s_ease-in-out_infinite,blink_1.5s_step-end_infinite]"
              style={{ transformOrigin: 'bottom center' }}
            />
          )}
        </button>
      </div>

      <style>{`
        @keyframes popUp {
          0%   { transform: translateY(120px); opacity: 0; }
          60%  { transform: translateY(-10px); opacity: 1; }
          80%  { transform: translateY(5px); opacity: 1; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeSlideIn {
          0% { transform: translateX(10px); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        @keyframes wave {
          0%   { transform: rotate(0deg); }
          10%  { transform: rotate(14deg); }
          20%  { transform: rotate(-8deg); }
          30%  { transform: rotate(14deg); }
          40%  { transform: rotate(-4deg); }
          50%  { transform: rotate(10deg); }
          60%  { transform: rotate(0deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes blink {
          0%, 88%, 100% { opacity: 1; }
          92%            { opacity: 0; }
          96%            { opacity: 1; }
          98%            { opacity: 0; }
        }
      `}</style>
    </>
  );
}
