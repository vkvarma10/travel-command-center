import { NextResponse } from 'next/server';
import { getNearbyPlaces, findPlace } from '@/services/placesService';

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const destination = searchParams.get('destination');
    const query = searchParams.get('query');

    try {
        if (query) {
            const place = await findPlace(query);
            return NextResponse.json({ place });
        }

        if (destination) {
            const places = await getNearbyPlaces(destination);
            return NextResponse.json({ places });
        }

        return NextResponse.json({ message: 'Destination or query is required' }, { status: 400 });
    } catch (error) {
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
