import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        maxlength: [60, 'Name cannot be more than 60 characters'],
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please provide a valid email',
        ],
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        select: false, // Do not return password by default
    },
    preferences: {
        budget: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium',
        },
        interests: {
            type: [String],
            default: [],
        },
    },
    experienceLevel: {
        type: String,
        enum: ['first-time', 'beginner', 'moderate', 'expert'],
        default: 'first-time',
    },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);
