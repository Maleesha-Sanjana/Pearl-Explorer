'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';

interface ChatMessage {
  id: number;
  text: string;
  isUser: boolean;
}

interface AiAssistantWidgetProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

const QUICK_PROMPTS = [
  {
    label: '10-Day Jan Itinerary',
    prompt: 'Plan a 10-day Sri Lanka itinerary for January',
  },
  {
    label: 'Festivals in Aug',
    prompt: 'What festivals happen in July and August?',
  },
  {
    label: 'Distance & Budget',
    prompt: 'How far is Colombo to Ella and what is the budget?',
  },
  {
    label: 'Food & Safety',
    prompt: 'Tips on Sri Lankan food, weather and safety',
  },
];

function getAiReply(text: string): string {
  const q = text.toLowerCase();
  if (q.includes('festival') || q.includes('aug') || q.includes('july')) {
    return 'In July–August, Kandy hosts the grand Esala Perahera (10 nights of dancers & torchlit processions). I recommend booking a Kandy hotel + licensed guide Rohan Perera early!';
  }
  if (q.includes('distance') || q.includes('ella') || q.includes('budget')) {
    return 'Colombo to Ella is ~205 km (5h 15m by private SUV, or take the scenic Kandy → Ella blue train). A 10-day mid-luxury trip averages $2,100–$2,400 including stays, driver & safaris.';
  }
  if (q.includes('food') || q.includes('safety') || q.includes('weather')) {
    return 'Sri Lanka is very welcoming for international travelers. Try hoppers, kottu, and Ceylon tea; drink bottled/filtered water; and visit the West/South coast Dec–Apr or East coast May–Oct.';
  }
  return 'Great choice! For a balanced 10-day January trip: Days 1–3 Sigiriya & Minneriya Safari, Days 4–5 Kandy, Days 6–7 Ella Tea Hills, Days 8–10 Yala & Mirissa. Want me to save this to your Trip Planner?';
}

export default function AiAssistantWidget({ isOpen, onToggle }: AiAssistantWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: 'Ayubowan! I can build your personalized Sri Lanka itinerary, estimate trip budgets, suggest hotels & local guides, or check travel times and festivals. What are you planning?',
      isUser: false,
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: Date.now(), text: trimmed, isUser: true };
    setMessages((prev) => [...prev, userMsg]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: getAiReply(trimmed), isUser: false },
      ]);
    }, 250);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const text = inputValue;
    setInputValue('');
    sendPrompt(text);
  };

  return (
    <>
      {/* Floating AI Travel Assistant Button */}
      <button
        type="button"
        aria-label="Open Ceylon AI Travel Assistant"
        aria-expanded={isOpen}
        aria-controls="ai-chat-panel"
        onClick={() => onToggle(!isOpen)}
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-light-primary text-light-on-primary shadow-md border border-light-on-primary/15 hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-transform duration-state-change active:scale-95"
      >
        <span className="w-7 h-7 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            smart_toy
          </span>
        </span>
        <span className="font-label text-label-lg">Ask AI Assistant</span>
      </button>

      {/* Modern Floating AI Chat Interface */}
      {isOpen && (
        <aside
          id="ai-chat-panel"
          role="dialog"
          aria-label="Ceylon AI Travel Assistant"
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] bg-light-surface rounded-xl border border-warm-sand-border shadow-md overflow-hidden flex flex-col"
        >
          <header className="bg-light-primary text-light-on-primary px-5 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  auto_awesome
                </span>
              </span>
              <div>
                <h3 className="font-title text-title-md text-light-on-primary">
                  Ceylon AI Assistant
                </h3>
                <p className="font-body text-body-sm text-light-on-primary/80">
                  Itineraries • Budgets • Local Tips
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close AI chat"
              onClick={() => onToggle(false)}
              className="w-8 h-8 rounded-full bg-light-on-primary/10 text-light-on-primary flex items-center justify-center hover:bg-light-on-primary/20"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          <div className="p-4 bg-light-surface-dim/50 flex flex-col gap-3 max-h-80 overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.isUser
                    ? 'self-end max-w-[85%] rounded-lg bg-light-primary text-light-on-primary p-3 font-body text-body-sm'
                    : 'self-start max-w-[88%] rounded-lg bg-light-surface border border-warm-sand-border p-3.5 shadow-sm font-body text-body-sm text-light-on-surface'
                }
              >
                {msg.text}
              </div>
            ))}

            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => sendPrompt(item.prompt)}
                  className="px-3 py-1.5 rounded-full bg-light-surface border border-warm-sand-border font-label text-label-sm text-light-primary hover:bg-light-primary-container transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-light-surface border-t border-warm-sand-border flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about destinations, safaris, guides..."
              className="flex-1 rounded-full border border-warm-sand-border bg-light-surface px-4 py-2 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0 hover:opacity-95"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                send
              </span>
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
