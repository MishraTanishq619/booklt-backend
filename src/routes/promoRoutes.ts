// booklt-backend/src/routes/promoRoutes.ts
import { Router, Request, Response } from 'express';

const router = Router();

// Mock Promo Code Data
const validPromoCodes = [
    { code: 'SAVE10', type: 'PERCENT', value: 0.10, min_purchase: 50.00, description: '10% off your booking' },
    { code: 'FLAT100', type: 'FLAT', value: 100.00, min_purchase: 200.00, description: '₹100 flat discount' },
    // Add more codes as needed
];

// --- POST /promo/validate - Validate promo codes
router.post('/validate', (req: Request, res: Response) => {
    const { code, current_price } = req.body;

    if (!code || typeof current_price !== 'number') {
        return res.status(400).json({ message: 'Missing code or current_price in request body.' });
    }

    const promo = validPromoCodes.find(p => p.code === code.toUpperCase());

    if (!promo) {
        return res.status(404).json({ message: 'Invalid promo code.' });
    }

    if (current_price < promo.min_purchase) {
        return res.status(400).json({
            message: `Minimum purchase of ₹${promo.min_purchase.toFixed(2)} required.`,
            is_valid: false,
        });
    }

    let discountedPrice = current_price;
    let discountAmount = 0;

    // Apply the discount based on type
    if (promo.type === 'PERCENT') {
        discountAmount = current_price * promo.value;
        discountedPrice = current_price - discountAmount;
    } else if (promo.type === 'FLAT') {
        discountAmount = promo.value;
        discountedPrice = current_price - discountAmount;
    }

    // Ensure the price doesn't go below zero
    discountedPrice = Math.max(0, discountedPrice);

    res.status(200).json({
        message: 'Promo code applied successfully!',
        is_valid: true,
        discount_amount: parseFloat(discountAmount.toFixed(2)),
        final_price: parseFloat(discountedPrice.toFixed(2)),
        description: promo.description,
    });
});

export default router;