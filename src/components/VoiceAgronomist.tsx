import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquareCode,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Bot,
  User,
  HelpCircle,
  RefreshCw,
} from 'lucide-react';
import { ChatMessage } from '../types';
import { QUICK_CHAT_SUGGESTIONS } from '../data/mockData';
import { requestAgronomyChat } from '../services/api';

interface VoiceAgronomistProps {
  selectedLanguage: string;
  selectedLocation: string;
}

export const VoiceAgronomist: React.FC<VoiceAgronomistProps> = ({
  selectedLanguage,
  selectedLocation,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: `Greetings! I am your AgriShield AI Agronomist for ${selectedLocation}. Ask me any question about crop health, organic pest treatment, spraying weather safety, or fertilizer calculation in ${selectedLanguage}.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputQuery;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsLoading(true);

    try {
      const reply = await requestAgronomyChat(text, messages, selectedLanguage, selectedLocation);

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeakMessage = (msg: ChatMessage) => {
    if (activeSpeechId === msg.id) {
      window.speechSynthesis?.cancel();
      setActiveSpeechId(null);
      return;
    }

    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(msg.text);
      utterance.rate = 0.95;
      utterance.onend = () => setActiveSpeechId(null);
      utterance.onerror = () => setActiveSpeechId(null);

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
      setActiveSpeechId(msg.id);
    }
  };

  const handleToggleMic = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsRecording(true);
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = selectedLanguage === 'Hindi' ? 'hi-IN' : selectedLanguage === 'Spanish' ? 'es-ES' : 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputQuery(transcript);
        setIsRecording(false);
      };

      recognition.onerror = () => setIsRecording(false);
      recognition.onend = () => setIsRecording(false);

      recognition.start();
    } else {
      alert('Voice dictation is simulated or browser does not support SpeechRecognition.');
      setIsRecording(false);
    }
  };

  return (
    <div className="space-y-6" id="voice-agronomist-module">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold">
            <Bot className="w-3.5 h-3.5 text-emerald-400" />
            <span>24/7 Voice & Multilingual Agronomic Assistant</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Voice-Enabled AI Agronomist
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl">
            Get instant expert guidance on plant pathology, chemical dosages, pesticide spraying safety, organic remedies, and soil health in <strong className="text-emerald-400">{selectedLanguage}</strong>.
          </p>
        </div>
      </div>

      {/* Main Chat Workspace */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col h-[550px]">
        {/* Quick Suggestion Chips */}
        <div className="pb-3 border-b border-slate-800 space-y-1.5 shrink-0">
          <span className="text-[11px] font-bold text-slate-400 flex items-center space-x-1">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Popular Agronomy Queries:</span>
          </span>

          <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
            {QUICK_CHAT_SUGGESTIONS.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip)}
                disabled={isLoading}
                className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs px-3 py-1 rounded-full whitespace-nowrap transition-all hover:border-emerald-500/50 disabled:opacity-50"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto my-4 space-y-4 pr-2">
          {messages.map((msg) => {
            const isAI = msg.sender === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isAI ? 'justify-start' : 'justify-end'}`}
              >
                {isAI && (
                  <div className="w-8 h-8 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-400">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-xl rounded-2xl p-4 text-xs leading-relaxed space-y-2 shadow-md ${
                    isAI
                      ? 'bg-slate-950 text-slate-200 border border-slate-800'
                      : 'bg-emerald-600 text-white font-medium'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800/60">
                    <span>{msg.timestamp}</span>

                    {isAI && (
                      <button
                        onClick={() => handleSpeakMessage(msg)}
                        className="text-emerald-400 hover:text-emerald-300 flex items-center space-x-1 font-bold"
                        id={`speak-msg-${msg.id}`}
                      >
                        {activeSpeechId === msg.id ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        <span>{activeSpeechId === msg.id ? 'Stop' : 'Listen Voice'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {!isAI && (
                  <div className="w-8 h-8 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center shrink-0 text-cyan-400">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center space-x-2 text-slate-400 text-xs p-3">
              <RefreshCw className="w-4 h-4 text-emerald-400 animate-spin" />
              <span>AgriShield AI is formulating agronomic advice...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Controls Bar */}
        <div className="pt-3 border-t border-slate-800 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2"
          >
            {/* Mic Toggle Button */}
            <button
              type="button"
              onClick={handleToggleMic}
              className={`p-3 rounded-xl border transition-all ${
                isRecording
                  ? 'bg-rose-500/20 border-rose-500 text-rose-400 animate-pulse'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
              title="Dictate query via voice microphone"
              id="mic-dictate-btn"
            >
              {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5 text-emerald-400" />}
            </button>

            <input
              type="text"
              placeholder={`Ask in ${selectedLanguage} (e.g. How much fungicide per liter?)`}
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              disabled={isLoading}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              id="agronomy-chat-input"
            />

            <button
              type="submit"
              disabled={isLoading || !inputQuery.trim()}
              className="bg-emerald-600 hover:bg-emerald-500 text-white p-3 rounded-xl transition-all shadow-md disabled:opacity-50"
              id="send-chat-btn"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
