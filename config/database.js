import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

//connect to MongoDB and return true if successful, false otherwise
const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB CONNECTED...');
        return true;
    }
    catch(err){
        console.error('ERROR CONNECTING TO MONGODB:', err);
        return false;
    }
}

export default connectDB;