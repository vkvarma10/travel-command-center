export interface Trip {
    _id: string;
    userId: string;
    origin: string;
    destination: string;
    startDate: Date;
    endDate: Date;
    budget: 'low' | 'medium' | 'high';
    type: 'solo' | 'friends' | 'family';
    packingList: string[];
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface User {
    _id: string;
    name: string;
    email: string;
    image?: string;
    preferences?: {
        budget: 'low' | 'medium' | 'high';
        interests: string[];
    };
    experienceLevel?: 'first-time' | 'beginner' | 'moderate' | 'expert';
}
