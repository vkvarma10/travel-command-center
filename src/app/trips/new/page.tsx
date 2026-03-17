import TripForm from '@/components/TripForm';

export default function NewTripPage() {
    return (
        <div className="container mx-auto flex min-h-screen items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Plan Your Next Adventure</h1>
                    <p className="text-gray-600">Tell us where you want to go, and we&apos;ll handle the rest.</p>
                </div>
                <TripForm />
            </div>
        </div>
    );
}
