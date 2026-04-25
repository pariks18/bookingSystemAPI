import Slot from '../models/slotModel.js';
import Service from '../models/serviceModel.js';
import mongoose from 'mongoose';

 const timeToMinutes = (time) => {
         const parts = time.split(':');
         const hours = Number(parts[0]);
         const minutes = Number(parts[1]);

    return hours * 60 + minutes;
};

//create slot for a service
const createSlot = async (req, res) =>
{
   
    try
    {
        const { serviceID, date, startTime , endTime , bookingCount } = req.body;

        console.log("Data Received", serviceID, date, startTime , endTime , bookingCount);
        if (!serviceID || !date || !startTime || !endTime) {
            return res.status(400).json({ message: 'Please provide all required fields.' });
            
        }
        const convertedDate = new Date(date);
        if (isNaN(convertedDate.getTime())) {
            return res.status(400).json({ message: 'Invalid date format. Please provide a valid date.' });
        }

        
        const service = await Service.findById(serviceID);
        if (!service) {
            return res.status(404).json({ message: 'Service not found.' });
        }

        const slotStart = timeToMinutes(startTime);
        const slotEnd = timeToMinutes(endTime);
        const serviceStart = timeToMinutes(service.startTime);
        const serviceEnd = timeToMinutes(service.endTime);

        if (slotStart < serviceStart || slotEnd > serviceEnd) {
            return res.status(400).json({
                message: 'Slot timing must be within service timing.'
            });
        }

        if(slotEnd-slotStart !== service.slotDuration)
        {
            return res.status(400).json({
                message: `Slot duration must be exactly ${service.slotDuration} minutes.`
            });
        }
        const existingSlot = await Slot.findOne({
            serviceID,
            date: convertedDate,
            startTime,
            endTime
        });
        if (existingSlot) {
            return res.status(400).json({ message: 'Slot already exists for this service and time.' });
        }

        const newSlot = await Slot.create({
            _id: new mongoose.Types.ObjectId(),
            serviceID: service._id,
            date: convertedDate,
            startTime: startTime,
            endTime: endTime,
            bookingCount: bookingCount
        });
        
        console.log('New slot created:', newSlot);
        
        res.status(201).json({ message: 'Slot created successfully', slot: newSlot });
    }
    catch (error)
    {
        console.error('Error creating slot:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

//get slots for a service for a specific date
const getSlotsforDateofService = async (req, res) =>
{
    try
    {
        const { serviceID, date } = req.query;
         const convertedDate = new Date(date);
        if (isNaN(convertedDate.getTime())) {
            return res.status(400).json({ message: 'Invalid date format. Please provide a valid date.' });
        }
         if (!serviceID || !date) {
            return res.status(400).json({ message: 'Please provide serviceID and date.' });
        }
       
        console.log("Query Received", serviceID, date);

      

        const service = await Service.findById(serviceID);
        if (!service) {
            return res.status(404).json({ message: 'Service not found.' });
        }
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999); 
        const slots = await Slot.find({
            serviceID: service._id,
            date: {
                $gte: startOfDay,
                $lte: endOfDay
            }
        });
        
        res.status(200).json({ slots: slots });
    }
    catch (error)
    {
        console.error('Error fetching slots:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

const getSlotById = async (req, res) =>
{
    try
    {
        const slotId=req.params.id;
        if(!mongoose.Types.ObjectId.isValid(slotId))
        {
            return res.status(400).json({ message: 'Invalid slot ID' });
        }
        const slot = await Slot.findById(slotId);
        if(!slot)
        {
            return res.status(404).json({ message: 'Slot not found' });
        }
        res.status(200).json({ slot: slot });       
    }
    catch (error)    {
        console.error('Error fetching slot:', error);
        res.status(500).json({ message: 'Server error' });
    }   
}


export { createSlot , getSlotById , getSlotsforDateofService };