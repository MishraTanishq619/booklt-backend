// booklt-backend/src/server.ts (Updated)
import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './db';
import experienceRoutes from './routes/experienceRoutes';
import bookingRoutes from './routes/bookingRoutes'; // <-- New
import promoRoutes from './routes/promoRoutes';     // <-- New
import slotRoutes from './routes/slotRoutes';

// Load environment variables
dotenv.config();

// Connect to Database
connectDB(); 

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.get('/', (req: Request, res: Response) => {
  res.status(200).send('Booklt Backend is running!');
});

app.use('/experiences', experienceRoutes);
app.use('/bookings', bookingRoutes); // Use the booking router
app.use('/promo', promoRoutes);     // Use the promo router
app.use('/slots', slotRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`⚡️ [server]: Server is running at http://localhost:${PORT}`);
});