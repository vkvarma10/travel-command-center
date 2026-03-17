'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import { Trip } from '@/types';
import PackingList from '@/components/PackingList';
import ChatAssistant from '@/components/ChatAssistant';
import TicketSearch from '@/components/TicketSearch';
import NearbyPlaces from '@/components/NearbyPlaces';
import Globe from '@/components/Globe';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Calendar, MapPin, DollarSign, User, Cloud, CloudOff, CheckCircle2, Type, Bold, Italic, List } from 'lucide-react';

const TripNotesEditor = ({ initialNotes }: { initialNotes: string }) => {
    const [notes, setNotes] = useState(initialNotes || '');
    const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing' | 'error'>('synced');
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setNotes(e.target.value);
        setSyncStatus('syncing');

        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            setSyncStatus('synced');
            // In a real app, API call to save goes here
        }, 1500);
    };

    return (
        <Card className="flex flex-col h-full border border-slate-800 bg-slate-900 shadow-xl overflow-hidden rounded-2xl backdrop-blur-[15px]">
            <CardHeader className="border-b border-slate-800/80 bg-slate-950/40 p-5 shrink-0">
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-3 text-slate-100">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
                            <Type className="h-4 w-4" />
                        </div>
                        <span className="text-lg font-semibold tracking-tight">Trip Notes</span>
                    </CardTitle>
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/50 border border-slate-800">
                        {syncStatus === 'synced' && (
                            <>
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Synced</span>
                            </>
                        )}
                        {syncStatus === 'syncing' && (
                            <>
                                <Cloud className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
                                <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider">Syncing</span>
                            </>
                        )}
                        {syncStatus === 'error' && (
                            <>
                                <CloudOff className="h-3.5 w-3.5 text-red-500" />
                                <span className="text-[10px] uppercase font-bold text-red-500 tracking-wider">Error</span>
                            </>
                        )}
                    </div>
                </div>
            </CardHeader>
            <div className="p-2 border-b border-slate-800 bg-slate-900/50 flex gap-1">
                <button className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors"><Bold className="h-4 w-4"/></button>
                <button className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors"><Italic className="h-4 w-4"/></button>
                <button className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors"><List className="h-4 w-4"/></button>
            </div>
            <CardContent className="p-0 flex-1 relative bg-slate-950/30">
                <textarea
                    value={notes}
                    onChange={handleNotesChange}
                    placeholder="Jot down important details, markdown supported..."
                    className="w-full h-full min-h-[250px] resize-none bg-transparent border-none p-5 text-slate-300 placeholder:text-slate-600 focus:ring-0 focus:outline-none scrollbar-thin scrollbar-thumb-slate-700"
                />
            </CardContent>
        </Card>
    );
};

export default function TripDetailPage() {
    const params = useParams();
    const [trip, setTrip] = useState<Trip | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrip = async () => {
            try {
                const res = await fetch(`/api/trips/${params.id}`);
                if (res.ok) {
                    const data = await res.json();
                    setTrip(data.trip);
                }
            } catch (error) {
                console.error('Failed to fetch trip', error);
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchTrip();
        }
    }, [params.id]);

    if (loading) {
        return <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-400">Loading trip details...</div>;
    }

    if (!trip) {
        return <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-400">Trip not found</div>;
    }

    return (
        <div className="min-h-screen bg-slate-950 font-sans pb-24">
            <div className="container mx-auto p-4 sm:p-6 pb-20 max-w-[1400px]">
                {/* Header with Globe Background */}
                <header className="relative mb-6 overflow-hidden rounded-[2rem] bg-slate-900 shadow-2xl border border-slate-800">
                    {/* Globe Background Layer */}
                    <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
                        <Globe center={[28.6139, 77.2090]} />
                    </div>
                    
                    {/* Overlay to ensure text readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-slate-900/20"></div>
                    
                    {/* Content */}
                    <div className="relative z-10 block p-8 md:p-14">
                        <div className="inline-block rounded-full bg-blue-600/20 border border-blue-500/30 px-3 py-1 mb-4">
                            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 drop-shadow-sm">Travel Command Center</span>
                        </div>
                        <h1 className="mb-6 text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight drop-shadow-lg">{trip.destination}</h1>
                        <div className="flex flex-wrap gap-3 text-slate-200 font-medium">
                            <div className="flex items-center gap-2 rounded-xl bg-slate-900/60 px-4 py-2.5 backdrop-blur-[10px] border border-slate-700 shadow-md">
                                <Calendar className="h-4 w-4 text-blue-400" />
                                <span className="text-sm">
                                    {new Date(trip.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} - {new Date(trip.endDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 rounded-xl bg-slate-900/60 px-4 py-2.5 backdrop-blur-[10px] border border-slate-700 shadow-md">
                                <MapPin className="h-4 w-4 text-blue-400" />
                                <span className="text-sm">From {trip.origin}</span>
                            </div>
                            <div className="flex items-center gap-2 rounded-xl bg-slate-900/60 px-4 py-2.5 capitalize backdrop-blur-[10px] border border-slate-700 shadow-md">
                                <User className="h-4 w-4 text-blue-400" />
                                <span className="text-sm">{trip.type}</span>
                            </div>
                            <div className="flex items-center gap-2 rounded-xl bg-slate-900/60 px-4 py-2.5 capitalize backdrop-blur-[10px] border border-slate-700 shadow-md">
                                <DollarSign className="h-4 w-4 text-blue-400" />
                                <span className="text-sm">{trip.budget}</span>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="grid gap-6 lg:grid-cols-12 items-start">
                    {/* Left Column: Packing & Info (Span 3) */}
                    <div className="space-y-6 lg:col-span-3">
                        <PackingList items={trip.packingList} />
                        <TripNotesEditor initialNotes={trip.notes || ''} />
                    </div>

                    {/* Middle Column: Discovery & Tickets (Span 6) */}
                    <div className="space-y-6 lg:col-span-6 min-w-0">
                        <TicketSearch
                            origin={trip.origin}
                            destination={trip.destination}
                            date={new Date(trip.startDate).toISOString().split('T')[0]}
                        />
                        <NearbyPlaces destination={trip.destination} />
                    </div>

                    {/* Right Column: AI Assistant (Span 3) */}
                    <div className="lg:col-span-3">
                        <div className="sticky top-6">
                            <ChatAssistant trip={trip} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
