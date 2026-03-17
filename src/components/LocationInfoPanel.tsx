'use client';

import { Cloud, MapPin, Info, Loader2, Camera } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export interface LocationInfo {
    weather_summary: string;
    top_3_places: string[];
    travel_tips: string[];
    vibe_check?: string;
}

interface LocationInfoPanelProps {
    info: LocationInfo | null;
    isLoading: boolean;
    address: string;
}

export function LocationInfoPanel({ info, isLoading, address }: LocationInfoPanelProps) {
    if (!address || address === 'Unknown Location') return null;

    return (
        <div className="absolute right-6 top-20 z-[1000] w-80 space-y-4">
            <Card className="border-none bg-gray-900/90 text-white shadow-xl backdrop-blur-md">
                <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <MapPin className="h-5 w-5 text-blue-400" />
                        <span className="truncate">{address.split(',')[0]}</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                            <Loader2 className="mb-2 h-8 w-8 animate-spin text-blue-500" />
                            <p>Asking AI for travel intel...</p>
                        </div>
                    ) : info ? (
                        <>
                            {/* Vibe Check */}
                            {info.vibe_check && (
                                <div className="rounded-lg bg-gray-800 p-3">
                                    <div className="mb-1 flex items-center gap-2 font-semibold text-purple-400">
                                        <Camera className="h-4 w-4" /> Vibe
                                    </div>
                                    <p className="text-gray-300">{info.vibe_check}</p>
                                </div>
                            )}

                            {/* Weather */}
                            <div className="rounded-lg bg-gray-800 p-3">
                                <div className="mb-1 flex items-center gap-2 font-semibold text-yellow-400">
                                    <Cloud className="h-4 w-4" /> Weather
                                </div>
                                <p className="text-gray-300">{info.weather_summary}</p>
                            </div>

                            {/* Top Places */}
                            <div className="rounded-lg bg-gray-800 p-3">
                                <div className="mb-1 flex items-center gap-2 font-semibold text-green-400">
                                    <MapPin className="h-4 w-4" /> Must Visit
                                </div>
                                <ul className="list-inside list-disc space-y-1 text-gray-300">
                                    {info.top_3_places.map((place, i) => (
                                        <li key={i}>{place}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Tips */}
                            <div className="rounded-lg bg-gray-800 p-3">
                                <div className="mb-1 flex items-center gap-2 font-semibold text-red-400">
                                    <Info className="h-4 w-4" /> Travel Tips
                                </div>
                                <ul className="list-inside list-disc space-y-1 text-gray-300">
                                    {info.travel_tips.map((tip, i) => (
                                        <li key={i}>{tip}</li>
                                    ))}
                                </ul>
                            </div>
                        </>
                    ) : (
                        <p className="text-center text-gray-500">Select a location to see details.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
