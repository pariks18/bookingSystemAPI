import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
{
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    slot: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Slot',
        required: true
    },
    service: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    }
},
{
    timestamps: true
}
)

bookingSchema.index({user:1,slot:1},{unique:true});
const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;