'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';

export default function TripForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        origin: '',
        destination: '',
        startDate: '',
        endDate: '',
        budget: 'medium',
        type: 'solo',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/trips', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                const data = await res.json();
                router.push(`/trips/${data.trip._id}`);
            }
        } catch (error) {
            console.error('Failed to create trip', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle>Trip Details</CardTitle>
            </CardHeader>
            <CardContent>
                <form id="trip-form" onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                            label="Origin City"
                            name="origin"
                            value={formData.origin}
                            onChange={handleChange}
                            required
                            placeholder="e.g. New York"
                        />
                        <Input
                            label="Destination City"
                            name="destination"
                            value={formData.destination}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Paris"
                        />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                            label="Start Date"
                            name="startDate"
                            type="date"
                            value={formData.startDate}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="End Date"
                            name="endDate"
                            type="date"
                            value={formData.endDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-1">
                            <label className="text-sm font-medium">Budget</label>
                            <select
                                name="budget"
                                value={formData.budget}
                                onChange={handleChange}
                                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="low">Low (Budget-friendly)</option>
                                <option value="medium">Medium (Balanced)</option>
                                <option value="high">High (Luxury)</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium">Trip Type</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="solo">Solo</option>
                                <option value="friends">Friends</option>
                                <option value="family">Family</option>
                            </select>
                        </div>
                    </div>
                </form>
            </CardContent>
            <CardFooter className="flex justify-end gap-4">
                <Button variant="ghost" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit" form="trip-form" disabled={loading}>
                    {loading ? 'Creating Trip...' : 'Create Trip Plan'}
                </Button>
            </CardFooter>
        </Card>
    );
}
