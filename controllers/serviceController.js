import Service from '../models/serviceModel.js';
import mongoose from 'mongoose';
//registering service
const registerService= async (req, res) =>
{

    try
    {
    const { name, slotDuration, startTime, endTime, price , maxBookingsPerSlot } = req.body;
    
    if (!name || !slotDuration || !startTime || !endTime || !price || !maxBookingsPerSlot) {  
        return res.status(400).json({ message: 'Please provide all required fields.' });
    }
    
    const newService = await Service.create({
        name: name,
        slotDuration: slotDuration,
        startTime: startTime,
        endTime: endTime,
        price: price,
        maxBookingsPerSlot: maxBookingsPerSlot
    });

    console.log('New service created:', newService);

    res.status(201).json({ message: 'Service registered successfully', service: newService });  
    }

    catch (error)
    {
        console.error('Error registering service:', error);
        res.status(500).json({ message: 'Server error' });
    }
}   

// get all services
const getAllServices = async (req, res) =>
{
    try
    {
        const services = await Service.find({});
        res.status(200).json({ services: services });
    }
    catch (error)
    {
        console.error('Error fetching services:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

//get service by id
const getServiceById = async (req, res) =>
{
    try
    {
        const serviceId= req.params.id;
        if(!mongoose.Types.ObjectId.isValid(serviceId))
        {
            return res.status(400).json({ message: 'Invalid service ID' });
        }
        const service = await Service.findById(serviceId);
        if(!service)
        {
            return res.status(404).json({ message: 'Service not found' });
        }
        res.status(200).json({ service: service });
    }
    catch (error)
    {
        console.error('Error fetching service:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

export { registerService, getAllServices, getServiceById };