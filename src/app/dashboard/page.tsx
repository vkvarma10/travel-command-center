'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Plus, Calendar, MapPin, Sparkles, Users, ArrowRight, Wallet, Clock } from 'lucide-react';
import { Trip } from '@/types';
import { useSession } from 'next-auth/react';

export default function DashboardPage() {
    const { data: session } = useSession();
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrips = async () => {
            try {
                const res = await fetch('/api/trips');
                if (res.ok) {
                    const data = await res.json();
                    setTrips(data.trips);
                }
            } catch (error) {
                console.error('Failed to fetch trips', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTrips();
    }, []);

    const userName = session?.user?.name?.split(' ')[0] || 'Traveler';

    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Header / Welcome Section */}
            <div className="bg-white border-b border-gray-100">
                <div className="container mx-auto px-6 py-12 lg:px-12">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Good evening, {userName} 👋</h1>
                            <p className="mt-2 text-gray-600">Ready to plan your next adventure?</p>
                        </div>
                        <Link href="/trips/new">
                            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20">
                                <Plus className="mr-2 h-5 w-5" /> Plan New Trip
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12 lg:px-12 space-y-12">
                {/* Quick Actions Grid */}
                <section>
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h2>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        <QuickActionCard
                            href="/trips/new"
                            icon={<Plus className="h-6 w-6 text-blue-600" />}
                            title="Plan a Trip"
                            description="Create a new itinerary"
                            color="bg-blue-50"
                        />
                        <QuickActionCard
                            href="/dashboard/chat"
                            icon={<Sparkles className="h-6 w-6 text-purple-600" />}
                            title="Ask AI Assistant"
                            description="Get instant travel advice"
                            color="bg-purple-50"
                        />
                        <QuickActionCard
                            href="#"
                            icon={<Users className="h-6 w-6 text-orange-600" />}
                            title="Community"
                            description="See trending destinations"
                            color="bg-orange-50"
                        />
                        <QuickActionCard
                            href="/dashboard/saved-places"
                            icon={<MapPin className="h-6 w-6 text-emerald-600" />}
                            title="Saved Places"
                            description="View your bucket list"
                            color="bg-emerald-50"
                        />
                    </div>
                </section>

                <div className="grid gap-12 lg:grid-cols-3">
                    {/* Main Content: Trips */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-900">Your Trips</h2>
                            <Link href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center">
                                View All <ArrowRight className="ml-1 h-4 w-4" />
                            </Link>
                        </div>

                        {loading ? (
                            <div className="grid gap-6 sm:grid-cols-2">
                                {[1, 2].map((i) => (
                                    <div key={i} className="h-64 animate-pulse rounded-2xl bg-gray-200" />
                                ))}
                            </div>
                        ) : trips.length === 0 ? (
                            <div className="rounded-2xl border-2 border-dashed border-gray-200 bg-white p-12 text-center">
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
                                    <MapPin className="h-8 w-8 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900">No trips planned yet</h3>
                                <p className="mt-2 text-gray-500 max-w-sm mx-auto">
                                    Your passport is waiting! Start planning your first adventure today.
                                </p>
                                <Link href="/trips/new" className="mt-6 inline-block">
                                    <Button variant="outline">Create First Trip</Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="grid gap-6 sm:grid-cols-2">
                                {trips.map((trip) => (
                                    <Link key={trip._id} href={`/trips/${trip._id}`}>
                                        <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1 border-gray-100 overflow-hidden group">
                                            <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600 relative">
                                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                                                <div className="absolute bottom-4 left-4 text-white">
                                                    <h3 className="font-bold text-xl">{trip.destination}</h3>
                                                </div>
                                            </div>
                                            <CardContent className="pt-6">
                                                <div className="space-y-4">
                                                    <div className="flex items-center text-sm text-gray-600">
                                                        <Calendar className="mr-2 h-4 w-4 text-gray-400" />
                                                        {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 capitalize">
                                                            {trip.type}
                                                        </span>
                                                        <div className="flex items-center text-sm text-gray-500">
                                                            <Wallet className="mr-1.5 h-3.5 w-3.5" />
                                                            <span className="capitalize">{trip.budget}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Sidebar: AI Insights & Tips */}
                    <div className="space-y-8">
                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 mb-6">Daily Insight</h2>
                            <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-none shadow-xl">
                                <CardHeader>
                                    <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
                                        <Sparkles className="h-5 w-5 text-white" />
                                    </div>
                                    <CardTitle className="text-lg">Did you know?</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-indigo-50 leading-relaxed">
                                        Kyoto, Japan has over 1,600 temples. The best time to visit for cherry blossoms is usually late March to early April.
                                    </p>
                                    <Link href="/dashboard/chat">
                                        <Button variant="secondary" className="mt-6 w-full bg-white text-indigo-600 hover:bg-indigo-50 border-none">
                                            Ask AI for More
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 mb-6">Trending Now</h2>
                            <div className="space-y-4">
                                <TrendingItem rank="1" place="Bali, Indonesia" activity="Surfing & Temples" />
                                <TrendingItem rank="2" place="Reykjavik, Iceland" activity="Northern Lights" />
                                <TrendingItem rank="3" place="Tulum, Mexico" activity="Beaches & Ruins" />
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}

function QuickActionCard({ href, icon, title, description, color }: { href: string; icon: React.ReactNode; title: string; description: string; color: string }) {
    return (
        <Link href={href}>
            <div className="group rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-blue-100">
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${color} transition-transform group-hover:scale-110`}>
                    {icon}
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{title}</h3>
                <p className="mt-1 text-sm text-gray-500">{description}</p>
            </div>
        </Link>
    );
}

function TrendingItem({ rank, place, activity }: { rank: string; place: string; activity: string }) {
    return (
        <div className="flex items-center gap-4 rounded-xl bg-white p-4 border border-gray-100 shadow-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-600">
                {rank}
            </span>
            <div>
                <h4 className="font-medium text-gray-900">{place}</h4>
                <p className="text-xs text-gray-500">{activity}</p>
            </div>
        </div>
    );
}
