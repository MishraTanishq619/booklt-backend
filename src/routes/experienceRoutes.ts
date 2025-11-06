// booklt-backend/src/routes/experienceRoutes.ts
import { Router, Request, Response } from 'express';
import Experience, { IExperience } from '../models/Experience';
import Slot, { ISlot } from '../models/Slot';

const router = Router();

// --- 1. GET /experiences - Return list of experiences [cite: 32]
router.get('/', async (req: Request, res: Response) => {
    try {
        // Fetch all experiences, selecting only necessary fields for the list view
        const experiences: IExperience[] = await Experience.find()
            .select('name price duration image_url description location')
            // .lean(); // Use .lean() for faster reads

        res.status(200).json(experiences);
    } catch (error) {
        console.error('Error fetching experiences:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// --- 2. GET /experiences/:id - Return details and slot availability [cite: 33]
router.get('/:id', async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
        // Fetch the specific experience
        const experience: IExperience | null = await Experience.findById(id)
            // .lean();

        if (!experience) {
            return res.status(404).json({ message: 'Experience not found' });
        }

        // Fetch available slots for the next 30 days
        const today = new Date();
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(today.getDate() + 30);

        const availableSlots: ISlot[] = await Slot.find({
            experience_id: id,
            // date: { $gte: today, $lte: thirtyDaysFromNow },
            // Filter out slots that are fully booked (booked_count < capacity)
            // $expr: { $lt: ['$booked_count', '$capacity'] }
        })
        .select('date time capacity booked_count')
        .sort('date time')
        // .lean();

        // Structure the response to include both details and slots
        res.status(200).json({
            details: experience,
            available_slots: availableSlots,
        });

    } catch (error: any) {
        // Check for invalid MongoDB ID format
        if (error.name === 'CastError') {
            return res.status(400).json({ message: 'Invalid Experience ID format' });
        }
        console.error(`Error fetching experience ${id}:`, error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

export default router;