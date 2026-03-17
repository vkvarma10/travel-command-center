'use client';


import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { MapPin, Star, Plus, Map } from 'lucide-react';
import { getNearbyPlaces, Place } from '@/services/placesService';
import { Button } from '@/components/ui/Button';

interface NearbyPlacesProps {
    destination: string;
}

export default function NearbyPlaces({ destination }: NearbyPlacesProps) {
    const [places, setPlaces] = useState<Place[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPlaces = async () => {
            try {
                const res = await fetch(`/api/places?destination=${encodeURIComponent(destination)}`);
                if (res.ok) {
                    const data = await res.json();
                    setPlaces(data.places);
                }
            } catch (error) {
                console.error('Failed to fetch places', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPlaces();
    }, [destination]);

    return (
        <Card className="overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl rounded-2xl backdrop-blur-[15px]">
            <CardHeader className="border-b border-slate-800/80 bg-slate-950/40 pb-4">
                <CardTitle className="flex items-center gap-3 text-slate-100">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
                        <MapPin className="h-4 w-4" />
                    </div>
                    <span className="text-lg font-semibold tracking-tight">Interactive Exploration</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                {loading ? (
                    <div className="flex gap-4 p-6 overflow-hidden">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-64 w-64 shrink-0 animate-pulse rounded-2xl bg-slate-800 border border-slate-700/50" />
                        ))}
                    </div>
                ) : (
                    <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 p-6 scrollbar-thin scrollbar-thumb-slate-700 pb-8">
                        {places.map((place, i) => {
                            // Mock live distance for demo purposes
                            const distance = (1.2 + (i * 0.8)).toFixed(1);
                            
                            return (
                                <a 
                                    href={`https://www.google.com/search?q=${encodeURIComponent(place.name + ' ' + destination)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    key={place.id} 
                                    className="group relative flex h-72 w-56 shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl bg-slate-800 shadow-lg transition-all hover:w-64 duration-500 border border-slate-700/50 hover:border-blue-500/50 cursor-pointer"
                                >
                                    {/* High-res Hero Image Background */}
                                    {place.image && (
                                        <>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={place.image} alt={place.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                            {/* Gradient overlay for readability */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent transition-opacity duration-300 group-hover:opacity-90"></div>
                                        </>
                                    )}
                                    
                                    {/* Content Area */}
                                    <div className="relative z-10 p-5 transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                                        <div className="mb-2 flex items-center justify-between">
                                            <span className="inline-block rounded-md bg-blue-600/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-sm border border-blue-500/50 shadow-sm">{place.type}</span>
                                            <span className="flex items-center rounded-md bg-slate-900/80 px-1.5 py-0.5 text-xs font-bold text-yellow-400 backdrop-blur-sm shadow-sm border border-slate-700/50">
                                                <Star className="mr-0.5 h-3 w-3 fill-yellow-400" />
                                                {place.rating}
                                            </span>
                                        </div>
                                        
                                        <h4 className="mb-1 line-clamp-2 font-bold leading-tight text-white drop-shadow-md">{place.name}</h4>
                                        
                                        {/* Distance Metadata */}
                                        <div className="mb-3 flex items-center text-xs text-slate-300 drop-shadow-sm font-medium">
                                            <Map className="mr-1.5 h-3 w-3 text-blue-400" />
                                            {distance} km from Hotel
                                        </div>
                                        
                                        <p className="line-clamp-2 text-xs text-slate-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100 mb-3 max-h-0 group-hover:max-h-12">{place.description}</p>
                                        
                                        <Button 
                                            size="sm" 
                                            className="w-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/50 transition-all font-semibold rounded-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 duration-300 border-none relative z-20 pointer-events-auto"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                // Handle Add to Itinerary logic here
                                            }}
                                        >
                                            <Plus className="h-4 w-4 mr-1.5" /> Add to Itinerary
                                        </Button>
                                    </div>
                                </a>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
