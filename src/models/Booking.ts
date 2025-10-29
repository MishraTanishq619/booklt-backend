// booklt-backend/src/models/Booking.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IBooking extends Document {
  user_name: string;
  user_email: string; // Required for minimal validation [cite: 24]
  slot_id: mongoose.Types.ObjectId;
  experience_id: mongoose.Types.ObjectId;
  quantity: number;
  total_price: number;
  promo_code_used?: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
}

const BookingSchema: Schema = new Schema({
  user_name: { type: String, required: true },
  user_email: { type: String, required: true, validate: {
    // Basic email regex for required field validation [cite: 39]
    validator: (v: string) => /\S+@\S+\.\S+/.test(v),
    message: (props: any) => `${props.value} is not a valid email address!`
  }},
  slot_id: { 
    type: Schema.Types.ObjectId, 
    ref: 'Slot', 
    required: true 
  },
  experience_id: { 
    type: Schema.Types.ObjectId, 
    ref: 'Experience', 
    required: true 
  },
  quantity: { type: Number, required: true, min: 1 },
  total_price: { type: Number, required: true, min: 0 },
  promo_code_used: { type: String, trim: true },
  status: { type: String, enum: ['PENDING', 'CONFIRMED', 'CANCELLED'], default: 'CONFIRMED' },
}, { timestamps: true });

export default mongoose.model<IBooking>('Booking', BookingSchema);