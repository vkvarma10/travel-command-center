'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Send, Bot, User, ArrowLeft, Sparkles, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        try {
            console.log('Sending message:', userMessage);
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [...messages, { role: 'user', content: userMessage }]
                }),
            });

            console.log('Response status:', response.status);
            if (!response.ok) throw new Error('Failed to fetch response');

            const data = await response.json();
            console.log('Response data:', data);
            setMessages(prev => [...prev, { role: 'assistant', content: data.content }]);
        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I encountered an error. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen flex-col bg-gray-50">
            {/* Header */}
            <header className="flex h-16 items-center border-b bg-white px-6 shadow-sm">
                <Link href="/dashboard" className="mr-4 rounded-full p-2 text-gray-500 hover:bg-gray-100">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                        <Bot className="h-5 w-5" />
                    </div>
                    <div>
                        <h1 className="text-lg font-semibold text-gray-900">AI Travel Assistant</h1>
                        <p className="text-xs text-green-600 flex items-center">
                            <span className="mr-1 h-1.5 w-1.5 rounded-full bg-green-600 animate-pulse"></span>
                            Online
                        </p>
                    </div>
                </div>
            </header>

            {/* Chat Area */}
            <main className="flex-1 overflow-y-auto p-4 md:p-6">
                <div className="mx-auto max-w-3xl space-y-6">
                    {messages.length === 0 && (
                        <div className="mt-12 text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100">
                                <Sparkles className="h-8 w-8 text-indigo-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">How can I help you today?</h2>
                            <p className="mt-2 text-gray-500">Ask me about destinations, itineraries, or packing tips.</p>

                            <div className="mt-8 grid gap-4 sm:grid-cols-2">
                                <SuggestionCard
                                    text="Plan a 3-day trip to Tokyo"
                                    onClick={() => setInput("Plan a 3-day trip to Tokyo")}
                                />
                                <SuggestionCard
                                    text="Best vegan food in Berlin?"
                                    onClick={() => setInput("Best vegan food in Berlin?")}
                                />
                                <SuggestionCard
                                    text="Packing list for Iceland in winter"
                                    onClick={() => setInput("Packing list for Iceland in winter")}
                                />
                                <SuggestionCard
                                    text="Hidden gems in New York City"
                                    onClick={() => setInput("Hidden gems in New York City")}
                                />
                            </div>
                        </div>
                    )}

                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            {msg.role === 'assistant' && (
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
                                    <Bot className="h-5 w-5" />
                                </div>
                            )}
                            <div
                                className={`max-w-[80%] rounded-2xl px-4 py-3 ${msg.role === 'user'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-800 shadow-sm border border-gray-100'
                                    }`}
                            >
                                <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
                            </div>
                            {msg.role === 'user' && (
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600">
                                    <User className="h-5 w-5" />
                                </div>
                            )}
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
                                <Bot className="h-5 w-5" />
                            </div>
                            <div className="flex items-center rounded-2xl bg-white px-4 py-3 shadow-sm border border-gray-100">
                                <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                                <span className="ml-2 text-sm text-gray-400">Thinking...</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </main>

            {/* Input Area */}
            <div className="border-t bg-white p-4">
                <div className="mx-auto max-w-3xl">
                    <form onSubmit={handleSubmit} className="flex gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your message..."
                            className="flex-1"
                            disabled={isLoading}
                        />
                        <Button type="submit" disabled={isLoading || !input.trim()} className="bg-indigo-600 hover:bg-indigo-700">
                            <Send className="h-4 w-4" />
                            <span className="sr-only">Send</span>
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}

function SuggestionCard({ text, onClick }: { text: string; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="rounded-xl border border-gray-200 bg-white p-4 text-left text-sm text-gray-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50"
        >
            {text}
        </button>
    );
}
