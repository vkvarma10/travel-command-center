import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Trip from '@/models/Trip';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        await connectDB();
        const trip = await Trip.findOne({ _id: id, userId: session.user.id });

        if (!trip) {
            return NextResponse.json({ message: 'Trip not found' }, { status: 404 });
        }

        return NextResponse.json({ trip });
    } catch (error) {
        console.error('Fetch trip error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        await connectDB();
        const trip = await Trip.findOneAndDelete({ _id: id, userId: session.user.id });

        if (!trip) {
            return NextResponse.json({ message: 'Trip not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Trip deleted' });
    } catch (error) {
        console.error('Delete trip error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
