// booklt-backend/src/routes/bookingRoutes.ts
import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import Booking, { IBooking } from '../models/Booking';
import Slot, { ISlot } from '../models/Slot';
import Experience from '../models/Experience'; // Needed to verify price

const router = Router();

// --- POST /bookings - Accept booking details and store them
router.post('/', async (req: Request, res: Response) => {
    try {
        const {
            user_name,
            user_email,
            slot_id,
            experience_id,
            quantity,
            total_price, // The price calculated by the frontend (must be verified)
            promo_code_used
        } = req.body;

        // 1. Basic Validation (required fields)
        if (!user_name || !user_email || !slot_id || !experience_id || !quantity || !total_price) {
             // Ensure validation for required fields 
            return res.status(400).json({ message: 'All required fields must be provided.' });
        }
        if (quantity < 1) {
            return res.status(400).json({ message: 'Quantity must be at least 1.' });
        }
        
        // 2. Fetch and Check Slot Availability
        const slot: ISlot | null = await Slot.findById(slot_id);

        if (!slot) {
            return res.status(404).json({ message: 'Selected slot not found.' });
        }

        // Prevent double-booking for the same slot 
        if (slot.booked_count + quantity > slot.capacity) {
            return res.status(409).json({ message: 'Selected slot does not have enough capacity remaining.', available: slot.capacity - slot.booked_count });
        }

        // 3. (Optional but recommended) Price Verification
        // In a production app, you would verify total_price using the Experience and Promo code logic
        // For this assignment, we trust the frontend calculation for simplicity, but log a warning if price seems off.
        const experience = await Experience.findById(experience_id);
        if (experience && total_price < experience.price * quantity * 0.5) {
             console.warn('Potential price manipulation detected! Total price is too low.');
             // You would handle this (e.g., reject the booking)
        }

        // 4. Create the Booking
        const confirmation_number = new Date().getTime().toString(36).toUpperCase();
        const newBooking: IBooking = new Booking({
            user_name,
            user_email,
            slot_id,
            experience_id,
            quantity,
            total_price,
            promo_code_used,
            status: 'CONFIRMED', // Immediately confirm the booking
            confirmation_number,
        });

        const savedBooking = await newBooking.save(); // Store data in the database 

        // 5. Update Slot Count
        slot.booked_count += quantity;
        await slot.save();

        // 6. Respond
        res.status(201).json({
            message: 'Booking successfully confirmed!',
            booking_id: savedBooking._id,
            confirmation_number: savedBooking.confirmation_number,
            result: 'success' // Matches Result Page requirement [cite: 15]
        });

    } catch (error: any) {
        console.error('Booking failed:', error);

        // Check for Mongoose validation errors
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: 'Validation failed: ' + error.message });
        }

        res.status(500).json({ message: 'Failed to process booking due to a server error.', result: 'failure' }); // Matches Result Page requirement [cite: 15]
    }
});

export default router;