import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function PUT(req: Request) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { preferences, experienceLevel } = await req.json();

        await connectDB();

        const user = await User.findByIdAndUpdate(
            session.user.id,
            {
                preferences,
                experienceLevel,
            },
            { new: true }
        );

        return NextResponse.json({ message: 'Profile updated', user });
    } catch (error) {
        console.error('Profile update error:', error);
        return NextResponse.json(
            { message: 'Internal server error' },
            { status: 500 }
        );
    }
}
