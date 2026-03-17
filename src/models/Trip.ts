import mongoose from 'mongoose';

const TripSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    origin: {
        type: String,
        required: [true, 'Please provide an origin city'],
    },
    destination: {
        type: String,
        required: [true, 'Please provide a destination city'],
    },
    startDate: {
        type: Date,
        required: [true, 'Please provide a start date'],
    },
    endDate: {
        type: Date,
        required: [true, 'Please provide an end date'],
    },
    budget: {
        type: String,
        enum: ['low', 'medium', 'high'],
        required: true,
    },
    type: {
        type: String,
        enum: ['solo', 'friends', 'family'],
        required: true,
    },
    packingList: {
        type: [String],
        default: [],
    },
    notes: {
        type: String,
    },
}, { timestamps: true });

export default mongoose.models.Trip || mongoose.model('Trip', TripSchema);
