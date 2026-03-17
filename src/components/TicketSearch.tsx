'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Plane, Train, Bus, Search, Activity, Zap, TrendingDown } from 'lucide-react';
import { searchTickets, Ticket } from '@/services/ticketService';

interface TicketSearchProps {
    origin: string;
    destination: string;
    date: string;
}

// Simple Sparkline SVG component
const Sparkline = () => (
    <svg className="h-8 w-16" viewBox="0 0 100 30" preserveAspectRatio="none">
        <path d="M0,15 Q10,5 20,20 T40,10 T60,25 T80,5 T100,10" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-500 drop-shadow-[0_0_2px_rgba(59,130,246,0.8)]" strokeLinecap="round" />
        <path d="M0,15 Q10,5 20,20 T40,10 T60,25 T80,5 T100,10 L100,30 L0,30 Z" fill="currentColor" className="text-blue-500/10" />
    </svg>
);

export default function TicketSearch({ origin, destination, date }: TicketSearchProps) {
    const [mode, setMode] = useState<'flight' | 'train' | 'bus'>('flight');
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async () => {
        setLoading(true);
        setSearched(true);
        try {
            const results = await searchTickets(origin, destination, date, mode);
            // Sort by price for cheapest first
            results.sort((a, b) => a.price - b.price);
            setTickets(results);
        } catch (error) {
            console.error('Search error', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl rounded-2xl backdrop-blur-[15px]">
            <CardHeader className="border-b border-slate-800/80 bg-slate-950/40 pb-4">
                <CardTitle className="flex items-center justify-between text-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
                            <Activity className="h-4 w-4" />
                        </div>
                        <span className="text-lg font-semibold tracking-tight">Live Booking Engine</span>
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
                <div className="mb-6 flex gap-2 p-1.5 bg-slate-800/50 rounded-xl border border-slate-700/50">
                    <Button
                        variant={mode === 'flight' ? 'primary' : 'ghost'}
                        onClick={() => setMode('flight')}
                        className={`flex-1 gap-2 rounded-lg transition-all border-none ${mode === 'flight' ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'}`}
                    >
                        <Plane className="h-4 w-4" /> <span className="hidden sm:inline">Flight</span>
                    </Button>
                    <Button
                        variant={mode === 'train' ? 'primary' : 'ghost'}
                        onClick={() => setMode('train')}
                        className={`flex-1 gap-2 rounded-lg transition-all border-none ${mode === 'train' ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'}`}
                    >
                        <Train className="h-4 w-4" /> <span className="hidden sm:inline">Train</span>
                    </Button>
                    <Button
                        variant={mode === 'bus' ? 'primary' : 'ghost'}
                        onClick={() => setMode('bus')}
                        className={`flex-1 gap-2 rounded-lg transition-all border-none ${mode === 'bus' ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'}`}
                    >
                        <Bus className="h-4 w-4" /> <span className="hidden sm:inline">Bus</span>
                    </Button>
                </div>

                <div className="mb-8 flex flex-col sm:flex-row gap-3">
                    <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/50 p-1.5 focus-within:border-blue-500/50 transition-colors">
                        <Input value={origin} readOnly className="border-none bg-transparent shadow-none focus-visible:ring-0 font-medium text-slate-200 h-10 w-full" />
                        <div className="flex shrink-0 h-6 w-6 items-center justify-center rounded-full bg-slate-800 border border-slate-700">
                            <span className="text-slate-400 text-xs">→</span>
                        </div>
                        <Input value={destination} readOnly className="border-none bg-transparent shadow-none focus-visible:ring-0 font-medium text-slate-200 h-10 w-full text-right sm:text-left" />
                    </div>
                    
                    <Button onClick={handleSearch} disabled={loading} className="shrink-0 h-[3.25rem] rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-8 font-semibold shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] transition-all active:scale-95 border-none">
                        {loading ? 'Searching...' : 'Search'}
                    </Button>
                </div>

                <div className="space-y-4">
                    {searched && tickets.length === 0 && !loading && (
                        <div className="flex flex-col items-center justify-center py-8 text-slate-400 bg-slate-950/30 rounded-xl border border-dashed border-slate-700">
                            <Search className="h-8 w-8 text-slate-600 mb-3" />
                            <p>No valid routes found for these parameters.</p>
                        </div>
                    )}
                    {loading && (
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => <div key={i} className="h-24 w-full animate-pulse rounded-xl bg-slate-800 border border-slate-800/50"></div>)}
                        </div>
                    )}
                    {!loading && tickets.map((ticket, index) => {
                        const isCheapest = index === 0;
                        return (
                        <div
                            key={ticket.id}
                            style={{ animationDelay: `${index * 50}ms` }}
                            className={`group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border p-5 transition-all hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-2 ${isCheapest ? 'bg-slate-800/80 border-blue-500/30 shadow-[0_0_20px_rgba(37,99,235,0.1)]' : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-800'}`}
                        >
                            {isCheapest && (
                                <div className="absolute -top-3 -right-2 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-1 shadow-lg border border-blue-400/20">
                                    <Zap className="h-3 w-3 text-yellow-300 fill-yellow-300" />
                                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">Lowest Price</span>
                                </div>
                            )}
                            
                            <div className="flex items-center gap-5">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${isCheapest ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'}`}>
                                    {ticket.type === 'flight' && <Plane className="h-6 w-6" />}
                                    {ticket.type === 'train' && <Train className="h-6 w-6" />}
                                    {ticket.type === 'bus' && <Bus className="h-6 w-6" />}
                                </div>
                                <div>
                                    <p className="font-bold text-slate-100 text-lg">{ticket.carrier}</p>
                                    <div className="flex items-center gap-3 mt-1.5">
                                        <span className="text-sm font-semibold text-slate-300">{ticket.departureTime}</span>
                                        <div className="flex flex-col items-center">
                                            <span className="text-[10px] text-slate-500 font-medium mb-0.5">{ticket.duration}</span>
                                            <div className="h-px w-10 sm:w-16 bg-slate-700 relative">
                                                <div className="absolute top-1/2 left-0 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-slate-500"></div>
                                                <div className="absolute top-1/2 right-0 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-slate-500"></div>
                                            </div>
                                        </div>
                                        <span className="text-sm font-semibold text-slate-300">{ticket.arrivalTime}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t border-slate-800 sm:border-t-0 pt-4 sm:pt-0">
                                <div className="flex items-center gap-4 sm:mb-3">
                                    <div className="hidden sm:block opacity-60">
                                        <Sparkline />
                                    </div>
                                    <p className={`text-2xl font-extrabold ${isCheapest ? 'text-blue-400' : 'text-slate-200'}`}>₹{ticket.price}</p>
                                </div>
                                <Button size="sm" className="bg-slate-100 text-slate-900 hover:bg-white hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all font-semibold rounded-lg">Book Now</Button>
                            </div>
                        </div>
                    )})}
                </div>
            </CardContent>
        </Card>
    );
}
