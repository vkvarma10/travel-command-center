'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Send, Bot, User, Phone, Car, Languages } from 'lucide-react';
import { Trip } from '@/types';

interface ChatAssistantProps {
    trip: Trip;
}

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export default function ChatAssistant({ trip }: ChatAssistantProps) {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: `Welcome aboard. I'm your digital concierge for ${trip.destination}. How can I assist with your itinerary?` },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, loading]);

    const handleQuickAction = (actionText: string) => {
        setInput(actionText);
        // We defer submission slightly to allow state to update visually if needed
        setTimeout(() => {
            const form = document.getElementById("chat-form") as HTMLFormElement;
            if (form) form.requestSubmit();
        }, 50);
    };

    const sendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        const text = input.trim();
        if (!text || loading) return;

        const userMessage: Message = { role: 'user', content: text };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [...messages, userMessage],
                    tripContext: {
                        destination: trip.destination,
                        type: trip.type,
                        budget: trip.budget,
                    },
                }),
            });

            const data = await res.json();
            if (res.ok) {
                setMessages((prev) => [...prev, data]);
            }
        } catch (error) {
            console.error('Chat error', error);
            setMessages((prev) => [...prev, { role: 'assistant', content: 'Connection temporarily lost. Please try your request again.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="flex h-[800px] flex-col border border-slate-800 bg-slate-900/80 shadow-2xl overflow-hidden rounded-2xl backdrop-blur-[15px]">
            <CardHeader className="border-b border-slate-800/80 bg-slate-950/40 p-5 shrink-0">
                <CardTitle className="flex items-center gap-3 text-slate-100">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
                        <Bot className="h-5 w-5" />
                    </div>
                    <div>
                        <span className="block text-base font-bold tracking-tight text-white">Smart Concierge</span>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                                Active • {trip.destination}
                            </span>
                        </div>
                    </div>
                </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-slate-700 space-y-5" ref={scrollRef}>
                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            {msg.role === 'assistant' && (
                                <div className="flex shrink-0 h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-blue-400 border border-slate-700 mt-1 shadow-sm">
                                    <Bot className="h-4 w-4" />
                                </div>
                            )}
                            <div
                                className={`rounded-2xl px-4 py-3 text-[14px] leading-relaxed shadow-sm ${
                                    msg.role === 'user'
                                    ? 'bg-blue-600 text-white rounded-tr-sm border border-blue-500 shadow-[0_4px_10px_rgba(37,99,235,0.2)]'
                                    : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-sm shadow-[0_4px_10px_rgba(0,0,0,0.1)]'
                                }`}
                            >
                                {msg.content}
                            </div>
                        </div>
                    </div>
                ))}
                
                {loading && (
                    <div className="flex justify-start w-full">
                        <div className="flex gap-3 max-w-[85%] flex-row">
                            <div className="flex shrink-0 h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-blue-400 border border-slate-700 mt-1 shadow-sm">
                                <Bot className="h-4 w-4" />
                            </div>
                            <div className="rounded-2xl bg-slate-800 border border-slate-700 px-5 py-4 rounded-tl-sm shadow-sm flex items-center gap-2">
                                <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    </div>
                )}
            </CardContent>

            <div className="bg-slate-900/90 border-t border-slate-800/80 p-4 shrink-0 flex flex-col gap-3 backdrop-blur-xl">
                {/* Quick Action Chips */}
                <div className="flex overflow-x-auto snap-x scrollbar-none gap-2 pb-1">
                    <button onClick={() => handleQuickAction('Book a local cab')} className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-full text-[11px] font-semibold text-slate-300 transition-colors shadow-sm">
                        <Car className="h-3 w-3 text-blue-400" /> Book a cab
                    </button>
                    <button onClick={() => handleQuickAction('Translate basic phrases to Hindi')} className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-full text-[11px] font-semibold text-slate-300 transition-colors shadow-sm">
                        <Languages className="h-3 w-3 text-blue-400" /> Translate to Hindi
                    </button>
                    <button onClick={() => handleQuickAction('Show emergency contacts')} className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-full text-[11px] font-semibold text-slate-300 transition-colors shadow-sm">
                        <Phone className="h-3 w-3 text-red-400" /> Emergency Contacts
                    </button>
                </div>

                <form id="chat-form" onSubmit={sendMessage} className="flex w-full gap-2 items-end">
                    <div className="relative flex-1">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type a command or question..."
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-6 text-sm text-slate-200 shadow-inner transition-colors focus-visible:bg-slate-900 focus-visible:ring-1 focus-visible:ring-blue-500 focus-visible:border-blue-500 placeholder:text-slate-500"
                        />
                    </div>
                    <Button 
                        type="submit" 
                        disabled={loading || !input.trim()}
                        className="h-[52px] w-[52px] shrink-0 rounded-xl bg-blue-600 p-0 hover:bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.3)] transition-all active:scale-95 disabled:opacity-50 border-none flex items-center justify-center"
                    >
                        <Send className="h-5 w-5 ml-1 text-white" />
                    </Button>
                </form>
            </div>
        </Card>
    );
}
