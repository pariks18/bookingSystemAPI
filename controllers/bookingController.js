import mongoose from 'mongoose';
import Slot from '../models/slotModel.js';
import Service from '../models/serviceModel.js';
import Booking from '../models/bookingModel.js';
//create booking
const createBooking = async (req, res) =>
{
    const session = await mongoose.startSession();

    try
    {
        session.startTransaction();
        const { slotID, userID ,serviceID} = req.body;

        if (!slotID || !userID || !serviceID) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: 'Please provide all required fields.' });
        }
       
        const service = await Service.findById(serviceID);
        if(!service)
        {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ message: 'Service not found.' });
        }

        const slot = await Slot.findOneAndUpdate(
        {
            _id:slotID,
            bookingCount: {$lt:service.maxBookingsPerSlot}
        },
        {
        $inc:{bookingCount:1},
        $addToSet : {users: userID}
        },
        {new:true, session}
    )

        

        if(!slot) 
            {
                await session.abortTransaction();
                session.endSession();
                return res.status(400).json({message:'slot not found or slot is fully booked'});}

        const newBooking = await Booking.create([{
            slot: slot._id,
            user: userID,
            service: serviceID
        }], { session });
        session.commitTransaction();
        session.endSession();
        console.log('New booking created:', newBooking[0]);
        res.status(201).json({message:'Booking created successfully', booking: newBooking});
}
catch (error)
{
    await session.abortTransaction();
    session.endSession();
    if (error.code === 11000) {
        return res.status(400).json({ message: 'User has already booked this service.' });
      }
console.log('Error creating booking:', error);
res.status(500).json({message:'ERROR creating booking'});
}
}
//for all bookings
const getAllBooking=async (req,res)=>
{
try{
const bookings= await Booking.find().populate('user').populate('slot').populate('service');
res.status(200).json({bookings:bookings});}
catch(error)
{
    res.status(500).json({message:'ERROR fetching bookings'});
}
}
//for the user booking
const getBookingByUser=async (req,res)=>
{
    try
    {
        const userId=req.params.userId;
        const bookings= await Booking.find({user: userId}).populate('user').populate('slot').populate('service');
        res.status(200).json({bookings:bookings});
    }
    catch(error)
    {
        res.status(500).json({message:'ERROR fetching bookings'});
    }
}
const getBookingById = async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate("user")
    .populate("slot")
    .populate("service");

  if (!booking) return res.status(404).json({ msg: "Not found" });

  res.json(booking);
};

const cancelBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    const slot = await Slot.findById(booking.slot);
    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }
    if(slot.bookingCount > 0)
    {
        slot.bookingCount--;
        await slot.save();
    }

    await Booking.findByIdAndDelete(bookingId);

    res.status(200).json({ message: "Booking cancelled successfully" });
  }
    catch (error) {
    console.error("Error cancelling booking:", error);
    res.status(500).json({ message: "Server error" });
  }
};



export { createBooking, getAllBooking, getBookingByUser, getBookingById, cancelBooking };


