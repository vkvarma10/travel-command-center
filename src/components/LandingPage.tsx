import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { MapPin, Compass, Backpack, MessageSquare, ArrowRight, Globe, Users, Star } from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="flex min-h-screen flex-col bg-white">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
                <div className="container mx-auto flex h-16 items-center justify-between px-6 lg:px-12">
                    <div className="flex items-center gap-2">
                        <div className="rounded-lg bg-blue-600 p-1.5 text-white">
                            <Compass className="h-6 w-6" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-gray-900">GoEasy</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                        <Link href="#features" className="hover:text-blue-600 transition-colors">Features</Link>
                        <Link href="#how-it-works" className="hover:text-blue-600 transition-colors">How it Works</Link>
                        <Link href="#community" className="hover:text-blue-600 transition-colors">Community</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <Link href="/auth/login">
                            <Button variant="ghost" className="text-gray-600 hover:text-blue-600">Log In</Button>
                        </Link>
                        <Link href="/auth/signup">
                            <Button className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20">Sign Up</Button>
                        </Link>
                    </div>
                </div>
            </header>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32">
                    <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-white to-white opacity-70"></div>
                    <div className="container mx-auto px-6 text-center lg:px-12">
                        <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600 mb-8 animate-fade-in-up">
                            <Star className="mr-1 h-3.5 w-3.5 fill-blue-600" />
                            The #1 Travel Companion for Beginners
                        </div>
                        <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl mb-6">
                            Explore the World <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Without the Stress.</span>
                        </h1>
                        <p className="mx-auto max-w-2xl text-lg text-gray-600 mb-10 leading-relaxed">
                            GoEasy is your personal AI travel guide. From packing lists to local secrets, we handle the details so you can focus on the adventure.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/auth/signup">
                                <Button size="lg" className="h-12 px-8 text-base bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-600/20 transition-all hover:scale-105">
                                    Start Your Journey
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                            <Link href="#features">
                                <Button variant="outline" size="lg" className="h-12 px-8 text-base border-gray-200 hover:bg-gray-50 hover:text-blue-600">
                                    Explore Features
                                </Button>
                            </Link>
                        </div>

                        {/* Stats / Social Proof */}
                        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-gray-100 pt-8 sm:grid-cols-4 lg:mx-auto lg:max-w-4xl">
                            <Stat number="10k+" label="Active Travelers" />
                            <Stat number="50+" label="Countries Supported" />
                            <Stat number="24/7" label="AI Assistance" />
                            <Stat number="4.9/5" label="User Rating" />
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-24 bg-gray-50">
                    <div className="container mx-auto px-6 lg:px-12">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Everything You Need</h2>
                            <p className="mt-4 text-lg text-gray-600">Comprehensive tools designed for the modern explorer.</p>
                        </div>
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            <FeatureCard
                                icon={<MessageSquare className="h-6 w-6 text-white" />}
                                color="bg-indigo-500"
                                title="AI Travel Assistant"
                                description="Chat with our smart assistant (powered by Grok) for instant advice on where to go, what to eat, and how to get there."
                            />
                            <FeatureCard
                                icon={<Backpack className="h-6 w-6 text-white" />}
                                color="bg-blue-500"
                                title="Smart Packing Lists"
                                description="Never forget a thing. Get personalized packing suggestions based on your destination's weather and your trip type."
                            />
                            <FeatureCard
                                icon={<MapPin className="h-6 w-6 text-white" />}
                                color="bg-emerald-500"
                                title="Local Discovery"
                                description="Find the best food spots, hidden parks, and must-see attractions near your destination with real-time data."
                            />
                            <FeatureCard
                                icon={<Globe className="h-6 w-6 text-white" />}
                                color="bg-violet-500"
                                title="Itinerary Planner"
                                description="Build the perfect day-by-day plan. Drag and drop activities to create a schedule that works for you."
                            />
                            <FeatureCard
                                icon={<Users className="h-6 w-6 text-white" />}
                                color="bg-orange-500"
                                title="Community Hub"
                                description="Connect with other travelers. Share tips, ask questions, and get inspired by real travel stories."
                            />
                            <FeatureCard
                                icon={<Compass className="h-6 w-6 text-white" />}
                                color="bg-pink-500"
                                title="Safety First"
                                description="Get real-time safety alerts and emergency contact information for every destination you visit."
                            />
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-6 lg:px-12">
                        <div className="relative rounded-3xl bg-blue-600 px-6 py-16 text-center shadow-2xl sm:px-16 lg:py-24 overflow-hidden">
                            {/* Decorative circles */}
                            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-blue-500 opacity-50 blur-3xl"></div>
                            <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 h-64 w-64 rounded-full bg-indigo-500 opacity-50 blur-3xl"></div>

                            <div className="relative z-10">
                                <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                    Ready to Start Your Adventure?
                                </h2>
                                <p className="mx-auto mt-6 max-w-xl text-lg text-blue-100">
                                    Join thousands of travelers who are exploring the world with confidence. Sign up today and plan your first trip in minutes.
                                </p>
                                <div className="mt-10 flex justify-center gap-4">
                                    <Link href="/auth/signup">
                                        <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 border-none h-12 px-8 font-semibold">
                                            Get Started for Free
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-gray-100 bg-white py-12">
                <div className="container mx-auto px-6 lg:px-12 flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="flex items-center gap-2">
                        <div className="rounded-lg bg-blue-600 p-1 text-white">
                            <Compass className="h-4 w-4" />
                        </div>
                        <span className="text-lg font-bold text-gray-900">GoEasy</span>
                    </div>
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} GoEasy. Built for explorers.
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-gray-400 hover:text-gray-600">
                            <span className="sr-only">Twitter</span>
                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                            </svg>
                        </Link>
                        <Link href="#" className="text-gray-400 hover:text-gray-600">
                            <span className="sr-only">GitHub</span>
                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}

function FeatureCard({ icon, color, title, description }: { icon: React.ReactNode; color: string; title: string; description: string }) {
    return (
        <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200 transition-all hover:-translate-y-1 hover:shadow-lg">
            <div className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl ${color} shadow-md transition-transform group-hover:scale-110`}>
                {icon}
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
        </div>
    );
}

function Stat({ number, label }: { number: string; label: string }) {
    return (
        <div className="flex flex-col items-center">
            <dt className="text-3xl font-extrabold text-gray-900">{number}</dt>
            <dd className="text-sm font-medium text-gray-500 uppercase tracking-wide mt-1">{label}</dd>
        </div>
    );
}
