// seed.ts
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { faker } from '@faker-js/faker';

import Experience, { IExperience } from './src/models/Experience';
import Slot from './src/models/Slot';

// Load environment variables
dotenv.config();

const experiencesData: Partial<IExperience>[] = [
    {
        name: "Sunrise Hot Air Balloon Ride in Cappadocia",
        description: "Experience the magic of a Cappadocia sunrise from above. Float over fairy chimneys and lunar landscapes.",
        price: 150.00,
        duration: "3 hours",
        image_url: faker.image.url({ width: 800, height: 600 }),
    },
    {
        name: "Guided Kayak Tour of Ha Long Bay",
        description: "Paddle through the limestone karsts of Vietnam's iconic bay. Discover hidden caves and pristine beaches.",
        price: 85.50,
        duration: "4 hours",
        image_url: faker.image.url({ width: 800, height: 600 }),
    },
    {
        name: "Traditional Japanese Tea Ceremony",
        description: "Learn the art and history of *Chadō* in a quiet, beautiful setting. Includes tasting premium Matcha.",
        price: 45.00,
        duration: "1.5 hours",
        image_url: faker.image.url({ width: 800, height: 600 }),
    },
];

const connectDB = async () => {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error('MONGODB_URI is not defined.');
    }
    await mongoose.connect(uri);
    console.log('✅ MongoDB connected successfully for seeding.');
};

const seedDB = async () => {
    try {
        await connectDB();

        console.log('--- Clearing existing data...');
        await Experience.deleteMany({});
        await Slot.deleteMany({});
        console.log('--- Data cleared.');

        // 1. Insert Experiences
        console.log('--- Inserting new Experiences...');
        const insertedExperiences = await Experience.insertMany(experiencesData);
        console.log(`--- Inserted ${insertedExperiences.length} Experiences.`);

        // 2. Generate and Insert Slots
        console.log('--- Generating and Inserting Slots...');
        const slotsToInsert = [];
        const slotTimes = ['08:00 AM', '11:00 AM', '02:00 PM'];

        for (const exp of insertedExperiences) {
            // Generate slots for the next 7 days
            for (let i = 0; i < 7; i++) {
                const date = new Date();
                date.setHours(0, 0, 0, 0); // Reset time to midnight
                date.setDate(date.getDate() + i);

                for (const time of slotTimes) {
                    const capacity = faker.number.int({ min: 10, max: 25 });
                    const booked_count = i === 3 && time === '11:00 AM' ? capacity : faker.number.int({ min: 0, max: capacity - 1 });

                    slotsToInsert.push({
                        experience_id: exp._id,
                        date: date,
                        time: time,
                        capacity: capacity,
                        booked_count: booked_count,
                    });
                }
            }
        }

        await Slot.insertMany(slotsToInsert);
        console.log(`--- Inserted ${slotsToInsert.length} Slots.`);

        // Note: Slot for the 3rd day at 11:00 AM is fully booked for testing the "sold-out" state.

        console.log('🌟 Seeding complete!');

    } catch (error) {
        console.error('❌ Error during seeding:', error);
    } finally {
        await mongoose.disconnect();
        process.exit(0);
    }
};

seedDB();