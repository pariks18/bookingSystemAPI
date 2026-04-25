import mongoose from 'mongoose';

import User from '../models/userModel.js';
import dotenv from 'dotenv';
dotenv.config();


const seedAdmin = async()=> 
{
    try
    {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB for seeding admin user');

        const existingAdmin = await User.findOne({ email: 'admin@example.com' });
        if (!existingAdmin) {
            const adminUser = new User(
            {
                firstName: 'Admin',
                lastName: 'Admin',
                email: 'admin@example.com',
                password: 'admin123',
                role: 'admin'
            });
            await adminUser.save();
            console.log('Admin user seeded successfully');
        } else {
            console.log('Admin user already exists');
        }
    } catch (error) {
        console.error('Error seeding admin user:', error);
    } finally {
        mongoose.connection.close();    
    }
}

seedAdmin();