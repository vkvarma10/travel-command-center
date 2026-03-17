import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISavedPlace extends Document {
    userId: string;
    name: string;
    address: string;
    lat: number;
    lng: number;
    image?: string;
    notes?: string;
    createdAt: Date;
}

const SavedPlaceSchema: Schema = new Schema({
    userId: { type: String, required: true },
    name: { type: String, required: true },
    address: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    image: { type: String },
    notes: { type: String },
    createdAt: { type: Date, default: Date.now },
});

// Prevent overwrite if compiled
const SavedPlace: Model<ISavedPlace> = mongoose.models.SavedPlace || mongoose.model<ISavedPlace>('SavedPlace', SavedPlaceSchema);

export default SavedPlace;
