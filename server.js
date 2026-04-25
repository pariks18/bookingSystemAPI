import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
//routes
import authRoute from './routes/authRoute.js';
import serviceRoute from './routes/serviceRoute.js';
import bookingRoute from './routes/bookingRoute.js';
import userRoute from './routes/userRoute.js';
import slotRoute from './routes/slotRoute.js';
//middlewares
import protect from './middlewares/authMiddleware.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

//authentication route
app.use('/api/auth', authRoute);

// Apply authentication middleware to all routes below
app.use(protect); 

app.use('/api/services', serviceRoute);

app.use('/api/slots', slotRoute); 
//booking route
app.use('/api/bookings', bookingRoute);


//user route
app.use('/api/users', userRoute);

app.get('/', (req, res) => {
  res.send('Welcome to the Booking System API!');
});


//routes



//connect to database and start server
const startServer = async () => {
    const databaseConnected = await connectDB();
    if(databaseConnected)
    {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
    else 
    {
        console.error('Connection to database failed. Server not Started.');
    }
}

startServer();





