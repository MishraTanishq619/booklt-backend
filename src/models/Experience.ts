// booklt-backend/src/models/Experience.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IExperience extends Document {
  name: string;
  description: string;
  price: number; // Base price for the experience
  duration: string; // e.g., '3 hours'
  image_url: string; // For the list/details page [cite: 46]
  location: string;
  about: string;
}

const ExperienceSchema: Schema = new Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  duration: { type: String, required: true },
  image_url: { type: String, required: true },
  location: { type: String, required: true },
  about: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<IExperience>('Experience', ExperienceSchema);