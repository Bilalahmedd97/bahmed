'use client';

import { useState, useEffect, useRef, KeyboardEvent } from 'react';

type Message = {
  id: string;
  role: 'user' | 'assistant' | 'error';
  content: string;
};

const STORAGE_KEY = 'sigma-chat-history';

// Sigma SVG avatar — friendly robot face with glasses and headset
function SigmaAvatar({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Head */}
      <rect x="14" y="16" width="36" height="30" rx="10" fill="#DBEAFE" />
      {/* Left eye with glasses */}
      <rect x="18" y="24" width="11" height="9" rx="3" fill="white" stroke="#3B82F6" strokeWidth="2" />
      <circle cx="23" cy="28" r="3" fill="#1E3A5F" />
      {/* Right eye with glasses */}
      <rect x="35" y="24" width="11" height="9" rx="3" fill="white" stroke="#3B82F6" strokeWidth="2" />
      <circle cx="40" cy="28" r="3" fill="#1E3A5F" />
      {/* Glasses bridge */}
      <line x1="29" y1="28" x2="35" y2="28" stroke="#3B82F6" strokeWidth="2" />
      {/* Smile */}
      <path d="M24 38 Q32 44 40 38" stroke="#1E3A5F" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Headset left */}
      <path d="M14 28 Q10 28 10 34 Q10 40 14 40" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Headset right */}
      <path d="M50 28 Q54 28 54 34 Q54 40 50 40" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Antenna */}
      <line x1="32" y1="16" x2="32" y2="10" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="8" r="3" fill="#3B82F6" />
    </svg>
  );
}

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
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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
          className="fixed bottom-24 right-6 w-[380px] max-h-[500px] flex flex-col rounded-2xl shadow-2xl overflow-hidden z-50 border border-gray-200"
          style={{ fontFamily: 'var(--font-geist-sans, sans-serif)' }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-[#1e2d4d]">
            <div className="flex-shrink-0">
              <SigmaAvatar size={36} />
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
              {/* Paper plane icon */}
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 translate-x-px -translate-y-px">
                <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Floating bubble button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Sigma chat' : 'Open Sigma chat'}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#1e2d4d] shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-50"
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
            <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
          </svg>
        ) : (
          <SigmaAvatar size={36} />
        )}
      </button>
    </>
  );
}
