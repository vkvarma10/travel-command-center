'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';

const INTERESTS = ['Nature', 'Nightlife', 'Food', 'Culture', 'Shopping', 'Adventure'];

export default function OnboardingPage() {
    const router = useRouter();
    const [experienceLevel, setExperienceLevel] = useState('first-time');
    const [budget, setBudget] = useState('medium');
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const toggleInterest = (interest: string) => {
        setSelectedInterests((prev) =>
            prev.includes(interest)
                ? prev.filter((i) => i !== interest)
                : [...prev, interest]
        );
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/user/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    experienceLevel,
                    preferences: {
                        budget,
                        interests: selectedInterests,
                    },
                }),
            });

            if (res.ok) {
                router.push('/dashboard');
            }
        } catch (error) {
            console.error('Failed to save profile', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <CardTitle className="text-2xl text-center">Tell us about your travel style</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Experience Level */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">How much travel experience do you have?</label>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {['first-time', 'beginner', 'moderate', 'expert'].map((level) => (
                                <button
                                    key={level}
                                    onClick={() => setExperienceLevel(level)}
                                    className={`rounded-md border p-2 text-sm capitalize transition-colors ${experienceLevel === level
                                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                                            : 'border-gray-200 hover:bg-gray-50'
                                        }`}
                                >
                                    {level.replace('-', ' ')}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Budget */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">What is your usual budget?</label>
                        <div className="grid grid-cols-3 gap-2">
                            {['low', 'medium', 'high'].map((b) => (
                                <button
                                    key={b}
                                    onClick={() => setBudget(b)}
                                    className={`rounded-md border p-2 text-sm capitalize transition-colors ${budget === b
                                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                                            : 'border-gray-200 hover:bg-gray-50'
                                        }`}
                                >
                                    {b}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Interests */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">What are you interested in? (Select all that apply)</label>
                        <div className="flex flex-wrap gap-2">
                            {INTERESTS.map((interest) => (
                                <button
                                    key={interest}
                                    onClick={() => toggleInterest(interest)}
                                    className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${selectedInterests.includes(interest)
                                            ? 'border-blue-600 bg-blue-600 text-white'
                                            : 'border-gray-200 hover:bg-gray-50'
                                        }`}
                                >
                                    {interest}
                                </button>
                            ))}
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSubmit} className="w-full" disabled={loading}>
                        {loading ? 'Saving...' : 'Complete Profile'}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
