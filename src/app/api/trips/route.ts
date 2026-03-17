import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Trip from '@/models/Trip';
import { generatePackingList } from '@/services/packingService';

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { origin, destination, startDate, endDate, budget, type } = body;

        if (!origin || !destination || !startDate || !endDate || !budget || !type) {
            return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
        }

        await connectDB();

        // Generate packing list
        const packingList = await generatePackingList(
            destination,
            new Date(startDate),
            new Date(endDate),
            type
        );

        const trip = await Trip.create({
            userId: session.user.id,
            origin,
            destination,
            startDate,
            endDate,
            budget,
            type,
            packingList,
        });

        return NextResponse.json({ message: 'Trip created', trip }, { status: 201 });
    } catch (error) {
        console.error('Create trip error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}

export async function GET(req: Request) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        await connectDB();
        const trips = await Trip.find({ userId: session.user.id }).sort({ createdAt: -1 });
        return NextResponse.json({ trips });
    } catch (error) {
        console.error('Fetch trips error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
