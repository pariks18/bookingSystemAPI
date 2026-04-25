import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true
    },
    slotDuration: {
        type: Number,
        required: true
    },
    startTime: {
        type: String,
        required: true
    },
    endTime: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    maxBookingsPerSlot: {
        type: Number,
        required: true,
        default: 5
    }
},
{
    timestamps: true
}
)

const Service = mongoose.model('Service', serviceSchema);

export default Service;