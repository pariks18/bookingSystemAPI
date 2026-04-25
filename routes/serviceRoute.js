import express from 'express';
import Service from '../models/serviceModel.js';
import { registerService ,  getServiceById  , getAllServices} from '../controllers/serviceController.js';
import isAdmin from '../middlewares/adminMiddleware.js';
const router =express.Router();

/*      Schema for service registration-->
        name: name,
        slotDuration: slotDuration,
        startTime: startTime,
        endTime: endTime,
        price: price,
        maxBookingsPerSlot: maxBookingsPerSlot
*/
//for admin only
router.post('/', isAdmin, registerService);

router.get('/services', isAdmin, getAllServices);
router.get('/:id', isAdmin, getServiceById);


export default router;