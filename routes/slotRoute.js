import express from 'express';
import { createSlot, getSlotsforDateofService , getSlotById} from '../controllers/slotController.js';
import isAdmin from '../middlewares/adminMiddleware.js';
const router =express.Router();

//schema for slot registration
/* 
    serviceID: serviceID,
    date: date,
    startTime: startTime,
    endTime: endTime,
    bookingCount: 0,
*/

router.post('/registerSlot', isAdmin, createSlot);

router.get('/services', isAdmin, getSlotsforDateofService);//request with date and serviceID in request body
router.get('/:id', isAdmin, getSlotById);//using parameter to get slot by id



export default router;