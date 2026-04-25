import express from 'express';
import { createBooking , getAllBooking, getBookingByUser, getBookingById, cancelBooking } from '../controllers/bookingController.js';
import isAdmin from '../middlewares/adminMiddleware.js';
const router =express.Router();
//admin routes

router.get('/allbookings', isAdmin, getAllBooking);
//user routes
/*slotID, userID, serviceID */
router.post('/', createBooking);
router.get('/user/:userId', getBookingByUser);

router.get('/booking/:id', getBookingById);
router.delete('/booking/:id', cancelBooking);


export default router;