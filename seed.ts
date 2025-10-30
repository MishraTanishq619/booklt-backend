// seed.ts
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { faker } from '@faker-js/faker';

import Experience, { IExperience } from './src/models/Experience';
import Slot from './src/models/Slot';

// Load environment variables
dotenv.config();

const experiencesData = [
    {
        "name": "Kayaking - Udupi",
        "description": "Curated small-group experience. Certified guide. Safety first with gear included.",
        "price": 999.00,
        "duration": "3 hours",
        "image_url": "https://images.unsplash.com/photo-1595931320730-c4589902db9a",
        "location": "Udupi, Karnataka",
        "about": "Precaution: Swimming skills are not mandatory, but water confidence is a must. Wear quick-drying clothes and carry sunscreen."
    },
    {
        "name": "Nandi Hills Sunrise",
        "description": "Curated small-group experience. Witness the iconic sunrise from Bangalore's popular hilltop.",
        "price": 899.00,
        "duration": "4 hours",
        "image_url": "https://plus.unsplash.com/premium_photo-1691868608265-9d5b7d3d936a",
        "location": "Nandi Hills, Bangalore",
        "about": "Precaution: Moderate difficulty hike. Please wear proper trekking shoes and carry a jacket as it gets very cold before dawn."
    },
    {
        "name": "Coorg Coffee Trail Walk",
        "description": "Explore lush coffee estates on a guided trail. Learn about coffee processing from bean to cup.",
        "price": 1299.00,
        "duration": "2.5 hours",
        "image_url": "https://images.unsplash.com/photo-1641243079795-7ac81a1c972e",
        "location": "Coorg, Karnataka",
        "about": "Precaution: Light physical activity. The trail may be muddy during monsoon. Wear comfortable walking shoes."
    },
    {
        "name": "Kayaking - River Expedition",
        "description": "Curated small-group experience. Explore calm river waters. Certified guide and all gear provided.",
        "price": 999.00,
        "duration": "3 hours",
        "image_url": "https://plus.unsplash.com/premium_photo-1664908405134-c3eb43824da4",
        "location": "Udupi, Karnataka",
        "about": "Precaution: All gear provided. Minimal arm strain expected. Suitable for beginners with basic fitness level."
    },
    {
        "name": "Nandi Hills Sunrise Viewpoint",
        "description": "Witness the spectacular dawn from the best viewpoint. Limited capacity experience.",
        "price": 899.00,
        "duration": "4 hours",
        "image_url": "https://plus.unsplash.com/premium_photo-1730065017300-f5093caad1a3",
        "location": "Nandi Hills, Bangalore",
        "about": "Precaution: Book early; capacity is limited due to restricted entry times. Be prepared for early morning departure."
    },
    {
        "name": "Boat Cruise - Sunderban Delta",
        "description": "Guided boat cruise through the Sunderban delta. A chance to see wildlife. Safety first with gear included.",
        "price": 999.00,
        "duration": "5 hours",
        "image_url": "https://images.unsplash.com/photo-1643264942781-3be860ed7cfc",
        "location": "Sunderban, West Bengal",
        "about": "Precaution: Long duration on water. Anti-nausea medication is recommended if you suffer from motion sickness. Bring binoculars!"
    },
    {
        "name": "Bungee Jumping - Manali",
        "description": "Adrenaline-fueled adventure jump experience. Certified gear. Safety first with highly trained instructors.",
        "price": 999.00,
        "duration": "1 hour",
        "image_url": "https://images.unsplash.com/photo-1635842319008-0ce3216d056e",
        "location": "Manali, Himachal Pradesh",
        "about": "Precaution: High physical stress. Participants must be under 120kg and over 18 years old. Not suitable for those with heart or spinal conditions."
    },
    {
        "name": "Coorg Coffee Trail Tasting",
        "description": "A relaxing walk and full coffee tasting experience. Learn the art of high-quality coffee.",
        "price": 1299.00,
        "duration": "2.5 hours",
        "image_url": "https://images.unsplash.com/photo-1640950824507-6d5a34cfb7ef",
        "location": "Coorg, Karnataka",
        "about": "Precaution: No pets allowed on the trail. Bring drinking water and wear layered clothing for changing weather."
    }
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