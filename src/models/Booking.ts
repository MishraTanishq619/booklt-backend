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
  confirmation_number: string;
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
  quantity: { type: Number, required: true },
  total_price: { type: Number, required: true },
  promo_code_used: { type: String },
  status: { type: String, required: true, enum: ['PENDING', 'CONFIRMED', 'CANCELLED'] },
  confirmation_number: { type: String, required: true, unique: true },
}, { timestamps: true });

export default mongoose.model<IBooking>('Booking', BookingSchema);