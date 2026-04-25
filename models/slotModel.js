import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema(
{
    serviceID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    date: {
        type: Date,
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
    bookingCount: {
        type: Number,
        required: true,
        default: 0
    }

},
{
    timestamps: true
}
)

const Slot = mongoose.model('Slot', slotSchema);

export default Slot;