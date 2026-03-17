'use client';

import { Cloud, MapPin, Loader2, Star, X, ExternalLink, Heart, Navigation, Clock, CalendarDays, Info } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useEffect, useState } from 'react';
import { Category } from './Map';

export interface NearbyPlace {
    id: string;
    name: string;
    type: Category;
    lat: number;
    lng: number;
    description: string;
    rating: number;
    reviews?: number;
    distanceKm?: number;
    image_keyword?: string;
    image?: string;
    date?: string; // For events
    time?: string; // For events
}

export interface RichLocationInfo {
    subtitle: string;
    description: string;
    weather?: {
        temp: string;
        condition: string;
    };
    places: NearbyPlace[];
    events: NearbyPlace[];
    trending: NearbyPlace[];
    key_facts: {
        label: string;
        value: string;
    }[];
}

interface RichLocationPanelProps {
    info: RichLocationInfo | null;
    isLoading: boolean;
    address: string;
    lat: number;
    lng: number;
    onClose: () => void;
    onSave: () => void;
    isSaved: boolean;
    activeCategory: string | null;
    onFlyTo: (lat: number, lng: number) => void;
}

const getWeatherDescription = (code: number): string => {
    const codes: Record<number, string> = {
        0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
        45: 'Fog', 48: 'Depositing rime fog', 51: 'Light drizzle', 53: 'Moderate drizzle', 55: 'Dense drizzle',
        61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain', 71: 'Slight snow', 73: 'Moderate snow', 75: 'Heavy snow',
        95: 'Thunderstorm'
    };
    return codes[code] || 'Unknown';
};

export function RichLocationPanel({ info, isLoading, address, lat, lng, onClose, onSave, isSaved, activeCategory, onFlyTo }: RichLocationPanelProps) {
    const [realWeather, setRealWeather] = useState<{ temp: string; condition: string } | null>(null);
    const [loadingWeather, setLoadingWeather] = useState(false);

    useEffect(() => {
        if (lat && lng) {
            fetchWeather(lat, lng);
        }
    }, [lat, lng]);

    const fetchWeather = async (latitude: number, longitude: number) => {
        setLoadingWeather(true);
        try {
            const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`);
            const data = await res.json();
            if (data.current) {
                setRealWeather({
                    temp: `${Math.round(data.current.temperature_2m)}°C`,
                    condition: getWeatherDescription(data.current.weather_code)
                });
            }
        } catch (error) {
            console.error("Failed to fetch weather", error);
        } finally {
            setLoadingWeather(false);
        }
    };

    if (!address || address === 'Unknown Location') return null;

    const getPlaceholder = (keyword: string, index: number) => {
        const prompt = encodeURIComponent(`${keyword} travel photography scenic 4k`);
        return `https://image.pollinations.ai/prompt/${prompt}?width=800&height=600&nologo=true&seed=${index}`;
    };

    const locationName = address.split(',')[0];
    const googleSearchUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

    const renderSkeletons = () => (
        <div className="space-y-4 mt-6 w-full">
            <div className="flex gap-2 w-full h-48 animate-pulse">
                <div className="w-2/3 bg-[#303134] rounded-2xl" />
                <div className="w-1/3 flex flex-col gap-2">
                    <div className="h-1/2 bg-[#303134] rounded-2xl" />
                    <div className="h-1/2 bg-[#303134] rounded-2xl" />
                </div>
            </div>
            <div className="h-24 bg-[#303134] rounded-2xl animate-pulse mt-8" />
            <div className="h-40 bg-[#303134] rounded-2xl animate-pulse" />
        </div>
    );

    const displayPlaces = activeCategory && activeCategory !== 'all' 
        ? info?.places.filter(p => p.type === activeCategory) || []
        : info?.places || [];

    return (
        <div className="absolute right-0 top-0 bottom-0 z-[1000] w-full md:w-[600px] bg-[#202124] text-gray-100 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300 flex flex-col border-l border-[#3c4043] font-sans selection:bg-[#8ab4f8] selection:text-[#202124]">
            {/* Header Sticky Bar */}
            <div className="sticky top-0 bg-[#202124]/90 backdrop-blur-md z-20 pb-2 pt-6 px-6 flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-normal text-white leading-tight">{locationName}</h1>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-[#bdc1c6]">{info?.subtitle || "City"}</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-full text-[#bdc1c6] hover:bg-[#303134] hover:text-white" onClick={() => window.open(googleSearchUrl, '_blank')}>
                         <ExternalLink className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-10 w-10 rounded-full bg-[#303134] text-white hover:bg-[#3c4043]" onClick={onClose}>
                        <X className="h-5 w-5" />
                    </Button>
                </div>
            </div>

            <div className="flex-1 px-6 pb-24">
                {isLoading ? (
                    <div className="pt-8 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-[#303134] rounded-full flex items-center justify-center mb-4">
                            <Loader2 className="h-8 w-8 animate-spin text-[#8ab4f8]" />
                        </div>
                        <h3 className="font-normal text-xl text-white">Exploring the region...</h3>
                        <p className="text-sm text-[#bdc1c6] mt-2 max-w-[300px]">Gathering local sights, rich knowledge, and conditions using AI.</p>
                        {renderSkeletons()}
                    </div>
                ) : info ? (
                    <div className="animate-in fade-in duration-500">
                        {/* Google Knowledge Panel style Hero Grid */}
                        <div className="grid grid-cols-3 gap-3 mt-4">
                            <div className="col-span-2 h-52 rounded-2xl overflow-hidden relative group cursor-pointer" onClick={() => window.open(googleSearchUrl, '_blank')}>
                                <img src={getPlaceholder(locationName, 0)} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={locationName} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-3 left-3 flex items-center gap-1 text-xs text-white/90 font-medium">
                                    <MapPin className="w-3 h-3" /> Explore Map
                                </div>
                            </div>
                            <div className="col-span-1 flex flex-col gap-3">
                                <div className="flex-1 bg-[#303134] rounded-2xl p-4 flex flex-col justify-center relative overflow-hidden">
                                     <div className="text-xs text-[#bdc1c6] mb-1">Weather</div>
                                     {loadingWeather ? (
                                         <Loader2 className="w-5 h-5 animate-spin text-[#8ab4f8]" />
                                     ) : realWeather ? (
                                         <>
                                            <div className="text-2xl font-normal text-white">{realWeather.temp}</div>
                                            <div className="text-xs text-[#bdc1c6] mt-1">{realWeather.condition}</div>
                                         </>
                                     ) : <div className="text-xs text-[#bdc1c6]">N/A</div>}
                                     <Cloud className="absolute right-[-10px] bottom-[-10px] w-16 h-16 text-white/5 pointer-events-none" />
                                </div>
                                <Button onClick={onSave} className={`flex-1 rounded-2xl text-sm font-medium transition-colors ${isSaved ? "bg-[#303134] text-[#8ab4f8] hover:bg-[#3c4043]" : "bg-[#8ab4f8] text-[#202124] hover:bg-[#aecbfa]"}`}>
                                    <Heart className={`mr-2 h-4 w-4 ${isSaved ? "fill-current" : ""}`} /> {isSaved ? "Saved" : "Save"}
                                </Button>
                            </div>
                        </div>

                        {/* About Section */}
                        <div className="mt-8">
                            <h2 className="text-lg font-normal tracking-wide text-white mb-3">About</h2>
                            <p className="text-[15px] leading-relaxed text-[#bdc1c6] font-light">
                                {info.description}
                            </p>
                        </div>

                        {/* Wikipedia-style Facts Table */}
                        {info.key_facts && info.key_facts.length > 0 && (
                            <div className="mt-6 border border-[#3c4043] rounded-xl overflow-hidden bg-[#2a2b2e]">
                                {info.key_facts.map((fact, i) => (
                                    <div key={i} className={`flex px-4 py-3.5 text-[15px] ${i !== 0 ? 'border-t border-[#3c4043]' : ''}`}>
                                        <span className="w-1/3 text-[#bdc1c6] font-light">{fact.label}</span>
                                        <span className="w-2/3 text-[#8ab4f8] hover:underline cursor-pointer">{fact.value}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Top Sights (Horizontal Carousel replacing raw list) */}
                        {displayPlaces.length > 0 && (
                            <div className="mt-10">
                                <h2 className="text-lg font-normal tracking-wide text-white mb-4">Top Sights</h2>
                                <div className="flex gap-3 overflow-x-auto pb-6 scrollbar-hide -mx-6 px-6">
                                    {displayPlaces.map((place, i) => (
                                        <div key={place.id} onClick={() => onFlyTo(place.lat, place.lng)} className="w-[140px] shrink-0 cursor-pointer group">
                                            <div className="w-full h-[180px] rounded-2xl overflow-hidden mb-3 bg-[#303134]">
                                                <img src={place.image || getPlaceholder(place.image_keyword || place.name, i + 1)} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" alt={place.name} loading="lazy" />
                                            </div>
                                            <h3 className="font-medium text-[15px] text-white line-clamp-2 leading-snug group-hover:text-[#8ab4f8] transition-colors">{place.name}</h3>
                                            <div className="flex items-center gap-1.5 mt-1.5">
                                                <span className="text-[13px] text-[#bdc1c6] font-medium">{place.rating}</span>
                                                <Star className="w-3.5 h-3.5 fill-[#fbbc04] text-[#fbbc04]" />
                                                <span className="text-[13px] text-[#bdc1c6]">({place.reviews || Math.floor(Math.random() * 5000) + 100})</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Events / News row style */}
                        {info.events && info.events.length > 0 && activeCategory !== 'attraction' && (
                            <div className="mt-8">
                                <h2 className="text-lg font-normal tracking-wide text-white mb-4">Upcoming Events</h2>
                                <div className="space-y-3">
                                    {info.events.map((event, i) => (
                                        <div key={event.id} onClick={() => onFlyTo(event.lat, event.lng)} className="flex gap-4 p-4 rounded-xl bg-[#303134] hover:bg-[#3c4043] transition-colors cursor-pointer group">
                                            <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                                                <img src={event.image || getPlaceholder(event.image_keyword || event.name, i + 10)} className="w-full h-full object-cover" alt={event.name} loading="lazy" />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-center">
                                                <h3 className="text-base font-medium text-[#8ab4f8] group-hover:underline line-clamp-1">{event.name}</h3>
                                                <p className="text-[13px] text-[#bdc1c6] mt-1 line-clamp-2 font-light">{event.description}</p>
                                                {event.date && (
                                                    <div className="flex items-center gap-2 mt-2 text-[12px] text-[#9aa0a6]">
                                                        <CalendarDays className="w-3 h-3" /> {event.date} • {event.time}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                        {/* Trending Row - People also search for style */}
                        {info.trending && info.trending.length > 0 && activeCategory === 'all' && (
                            <div className="mt-10 pt-8 border-t border-[#3c4043]">
                                <h2 className="text-lg font-normal tracking-wide text-white mb-4">People also search for</h2>
                                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6">
                                    {info.trending.map((trend, i) => (
                                        <div key={trend.id} onClick={() => onFlyTo(trend.lat, trend.lng)} className="w-[100px] shrink-0 cursor-pointer text-center group">
                                            <div className="w-[100px] h-[100px] rounded-full overflow-hidden mb-2 mx-auto border-2 border-transparent group-hover:border-[#8ab4f8] transition-colors">
                                                <img src={trend.image || getPlaceholder(trend.image_keyword || trend.name, i + 20)} className="w-full h-full object-cover" alt={trend.name} loading="lazy" />
                                            </div>
                                            <h3 className="font-normal text-[13px] text-[#bdc1c6] group-hover:text-white line-clamp-2">{trend.name}</h3>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ) : null}
            </div>
        </div>
    );
}
