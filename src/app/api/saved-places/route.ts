import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/dbConnect';
import SavedPlace from '@/models/SavedPlace';

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user || !session.user.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const places = await SavedPlace.find({ userId: session.user.email }).sort({ createdAt: -1 }); // Using email as ID for now if ID is missing

        return NextResponse.json(places);
    } catch (error) {
        console.error('Error fetching saved places:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user || !session.user.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await req.json();
        const { name, address, lat, lng, image } = body;

        if (!name || !lat || !lng) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        await dbConnect();

        const newPlace = await SavedPlace.create({
            userId: session.user.email as string, // Using email as ID
            name,
            address,
            lat,
            lng,
            image
        });

        return NextResponse.json(newPlace, { status: 201 });
    } catch (error) {
        console.error('Error saving place:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user || !session.user.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Missing ID' }, { status: 400 });
        }

        await dbConnect();
        await SavedPlace.findOneAndDelete({ _id: id, userId: session.user.email });

        return NextResponse.json({ message: 'Deleted successfully' });
    } catch (error) {
        console.error('Error deleting place:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
