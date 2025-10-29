// booklt-backend/src/models/Slot.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface ISlot extends Document {
  experience_id: mongoose.Types.ObjectId;
  date: Date; // The specific date of the slot
  time: string; // The start time (e.g., '10:00 AM')
  capacity: number; // Max number of people for this slot
  booked_count: number; // Current number of bookings (important for double-booking check )
}

const SlotSchema: Schema = new Schema({
  experience_id: { 
    type: Schema.Types.ObjectId, 
    ref: 'Experience', 
    required: true 
  },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  capacity: { type: Number, required: true, min: 1 },
  booked_count: { type: Number, default: 0, min: 0 },
}, { timestamps: true });

// Ensure we can efficiently query slots by experience and date
SlotSchema.index({ experience_id: 1, date: 1, time: 1 }, { unique: true });

export default mongoose.model<ISlot>('Slot', SlotSchema);