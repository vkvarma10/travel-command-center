'use client';

import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ArrowLeft, Search, MapPin, Loader2, MousePointerClick, Heart, Compass } from 'lucide-react';
import Link from 'next/link';
import { useState, useCallback, useEffect, useRef } from 'react';
import { RichLocationPanel, RichLocationInfo, NearbyPlace } from '@/components/RichLocationPanel';
import { Category, MarkerData } from '@/components/Map';

const Map = dynamic(() => import('@/components/Map'), {
    ssr: false,
    loading: () => (
        <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-500">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                <p>Loading Modern Map...</p>
            </div>
        </div>
    )
});

interface SavedPlace {
    _id: string;
    name: string;
    address: string;
    lat: number;
    lng: number;
    image?: string;
}

const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

// Filter Categories
const CATEGORIES: { id: Category | 'all', label: string, icon: string }[] = [
    { id: 'all', label: 'All', icon: '🌍' },
    { id: 'attraction', label: 'Attractions', icon: '📸' },
    { id: 'food', label: 'Food & Dining', icon: '🍔' },
    { id: 'event', label: 'Events', icon: '🎭' },
    { id: 'sport', label: 'Sports', icon: '⚽' },
    { id: 'culture', label: 'Culture', icon: '🏛️' },
    { id: 'park', label: 'Parks', icon: '🌲' }
];

export default function SavedPlacesPage() {
    const [center, setCenter] = useState<[number, number]>([28.6139, 77.2090]); // Default: New Delhi
    const [address, setAddress] = useState('New Delhi, India');
    const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
    const [isLoadingAddress, setIsLoadingAddress] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [savedPlaces, setSavedPlaces] = useState<SavedPlace[]>([]);
    const [isBucketListOpen, setIsBucketListOpen] = useState(false);
    
    // Discovery
    const [locationInfo, setLocationInfo] = useState<RichLocationInfo | null>(null);
    const [isLoadingInfo, setIsLoadingInfo] = useState(false);
    const [isPanelOpen, setIsPanelOpen] = useState(true);
    const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        fetchSavedPlaces();
        detectLocation(); // Auto-detect on load if permitted
    }, []);

    const detectLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;
                setUserLocation([lat, lng]);
                setCenter([lat, lng]);
                handleLocationDetection(lat, lng);
            });
        }
    };

    const handleLocationDetection = async (lat: number, lng: number) => {
        setIsLoadingAddress(true);
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`, { headers: { 'User-Agent': 'GoEasyTravelApp/1.0' } });
            const data = await res.json();
            if (data && data.display_name) {
                const simpleAddress = data.display_name.split(', ').slice(0, 3).join(', ');
                setAddress(simpleAddress);
                fetchLocationInfo(simpleAddress, lat, lng);
            }
        } catch (error) {
            console.error('Failed reverse geocoding', error);
        } finally {
            setIsLoadingAddress(false);
        }
    };

    const fetchSavedPlaces = async () => {
        try {
            const res = await fetch('/api/saved-places');
            if (res.ok) {
                const data = await res.json();
                setSavedPlaces(data);
            }
        } catch (error) {
            console.error('Failed to load bucket list', error);
        }
    };

    const fetchLocationInfo = useCallback(async (locationName: string, lat: number, lng: number) => {
        setIsLoadingInfo(true);
        setIsPanelOpen(true);
        
        // Let's create an AI Prompt to generate robust 10km radius discovery JSON
        const prompt = `Act as an automated localized JSON data API. Calculate bounds for a 10km radius around "${locationName}" (Lat: ${lat}, Lng: ${lng}). Return ONLY a JSON object with this exact structure containing diverse, realistic places around that location. The output must strictly be JSON without markdown:
        {
           "subtitle": "Short descriptive subtitle",
           "description": "2-3 engaging sentences about the city.",
           "places": [
               { "id": "p1", "name": "Place Name", "type": "attraction|food|sport|culture|park", "lat": <number offset slightly from ${lat}>, "lng": <number offset slightly from ${lng}>, "description": "Short description", "rating": 4.5, "reviews": 1200, "image_keyword": "Place Name" }
           ], 
           // Need exactly 10 places.
           "events": [
               { "id": "e1", "name": "Event Name", "type": "event", "lat": <number offset slightly from ${lat}>, "lng": <number offset slightly from ${lng}>, "description": "Short description", "rating": 4.8, "date": "Tomorrow", "time": "18:00" }
           ],
           // Need exactly 3 upcoming events.
           "trending": [ // Array of 3 highly popular places or events from the above types ],
           "key_facts": [ { "label": "Language", "value": "English" }, { "label": "Currency", "value": "USD" }, { "label": "Best Time", "value": "Spring" } ]
        }`;

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: [{ role: 'user', content: prompt }] })
            });

            const data = await res.json();
            if (!data.content) throw new Error('Invalid response');

            let content = data.content.replace(/```json/g, '').replace(/```/g, '').trim();
            const rawInfo = JSON.parse(content);

            // Compute distances
            const locStart = userLocation || center; // Distance from user if known, else from center
            const processPlace = (p: any) => ({
                ...p,
                distanceKm: getDistance(locStart[0], locStart[1], p.lat, p.lng)
            });

            const finalInfo: RichLocationInfo = {
                subtitle: rawInfo.subtitle || 'Discover amazing places.',
                description: rawInfo.description || '',
                places: (rawInfo.places || []).map(processPlace),
                events: (rawInfo.events || []).map(processPlace),
                trending: (rawInfo.trending || []).map(processPlace),
                key_facts: rawInfo.key_facts || []
            };

            setLocationInfo(finalInfo);
        } catch (error) {
            console.error('Discovery failed', error);
            setLocationInfo(getFallbackInfo(lat, lng));
        } finally {
            setIsLoadingInfo(false);
        }
    }, [userLocation, center]);

    const getFallbackInfo = (lat: number, lng: number): RichLocationInfo => {
        const dist = userLocation ? getDistance(userLocation[0], userLocation[1], lat + 0.01, lng + 0.01) : 1.5;
        return {
            subtitle: "Exciting Destination", description: "Discover the best spots in a 10km radius.",
            places: [{ id: "fallback1", name: "City Center Explorer", type: "attraction", lat: lat + 0.01, lng: lng + 0.01, description: "A beautiful place to walk around.", rating: 4.5, distanceKm: dist }],
            events: [], trending: [], key_facts: []
        };
    };

    const handleCenterChange = useCallback((lat: number, lng: number) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(async () => {
            setIsLoadingAddress(true);
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`, { headers: { 'User-Agent': 'GoEasyTravelApp/1.0' } });
                const data = await res.json();
                if (data && data.display_name) {
                    const simpleAddress = data.display_name.split(', ').slice(0, 3).join(', ');
                    setAddress(simpleAddress);
                    fetchLocationInfo(simpleAddress, lat, lng);
                }
            } catch (error) {
                console.error('Failed to get address', error);
            } finally {
                setIsLoadingAddress(false);
            }
        }, 1200);
    }, [fetchLocationInfo]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        setIsSearching(true);
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=1`, { headers: { 'User-Agent': 'GoEasyTravelApp/1.0' } });
            const data = await res.json();
            if (data && data.length > 0) {
                const { lat, lon } = data[0];
                const newLat = parseFloat(lat);
                const newLng = parseFloat(lon);
                setCenter([newLat, newLng]);
                // the moveend event will trigger handleCenterChange, so we avoid redundant fetch tasks
            }
        } catch (error) {
            console.error('Search failed', error);
        } finally {
            setIsSearching(false);
        }
    };

    const savePlace = async () => {
        try {
            const res = await fetch('/api/saved-places', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: address.split(',')[0],
                    address: address,
                    lat: center[0],
                    lng: center[1],
                    image: `https://image.pollinations.ai/prompt/${encodeURIComponent(address.split(',')[0])}?width=100&height=100&nologo=true`
                })
            });

            if (res.ok) fetchSavedPlaces();
        } catch (error) {
            console.error('Failed to save place', error);
        }
    };

    // Combine all points for map markers based on filters
    const allItems = [...(locationInfo?.places || []), ...(locationInfo?.events || [])];
    const filteredMarkers: MarkerData[] = allItems
        .filter(item => activeCategory === 'all' || item.type === activeCategory)
        .map(item => ({ id: item.id, lat: item.lat, lng: item.lng, name: item.name, type: item.type as Category }));
        
    return (
        <div className="flex h-screen flex-col bg-gray-50">
            {/* Header */}
            <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm z-50">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div className="flex items-center gap-2">
                        <Compass className="h-6 w-6 text-blue-600" />
                        <h1 className="text-xl font-bold tracking-tight text-gray-900">Map Discovery</h1>
                    </div>
                </div>
                
                {/* Search Bar in Header */}
                <div className="flex-1 max-w-xl mx-8 relative">
                    <form onSubmit={handleSearch} className="relative rounded-full bg-gray-100/80 border border-gray-200/60 shadow-inner group focus-within:ring-2 focus-within:ring-blue-100 transition-all flex items-center">
                        <Search className="absolute left-4 h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                        <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search a city, area to discover..."
                            className="h-12 w-full rounded-full border-none pl-12 pr-24 focus-visible:ring-0 bg-transparent text-gray-900 placeholder:text-gray-500 font-medium"
                        />
                        <div className="absolute right-1 flex items-center gap-1">
                            <Button type="button" variant="ghost" size="sm" onClick={detectLocation} className="h-10 w-10 p-0 text-blue-600 hover:bg-white rounded-full bg-white shadow-sm" title="My Location">
                                <MousePointerClick className="h-4 w-4" />
                            </Button>
                            <Button type="submit" size="sm" disabled={isSearching} className="h-10 px-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md">
                                {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Search'}
                            </Button>
                        </div>
                    </form>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden md:flex flex-col items-end mr-4">
                        <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">10km Radius</span>
                        <span className="text-sm font-semibold text-gray-700">Exploration Mode</span>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="relative flex-1 overflow-hidden bg-gray-100 flex flex-col">
                
                {/* Smart Filters Toolbar (Floating) */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[500] pointer-events-auto">
                    <div className="bg-white/90 backdrop-blur-md px-3 py-2.5 rounded-full shadow-lg border border-gray-200/50 flex items-center gap-2 overflow-x-auto max-w-full">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`whitespace-nowrap flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat.id ? 'bg-blue-600 text-white shadow-md' : 'bg-transparent text-gray-600 hover:bg-gray-100'}`}
                            >
                                <span>{cat.icon}</span> {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Map */}
                <Map center={center} onCenterChange={handleCenterChange} markers={filteredMarkers} onMarkerClick={(id) => setIsPanelOpen(true)} />

                {/* Rich Panel */}
                {isPanelOpen && (
                    <div className="z-[1000] absolute right-0 top-0 bottom-0 pointer-events-auto">
                        <RichLocationPanel
                            info={locationInfo}
                            isLoading={isLoadingInfo}
                            address={address}
                            lat={center[0]}
                            lng={center[1]}
                            onClose={() => setIsPanelOpen(false)}
                            onSave={savePlace}
                            isSaved={savedPlaces.some(p => p.name === address.split(',')[0])}
                            activeCategory={activeCategory}
                            onFlyTo={(lat, lng) => setCenter([lat, lng])}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
