import express from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';
import protect from '../middlewares/authMiddleware.js';

const router =express.Router();

//register route
router.post('/register', registerUser);

//login route
router.post('/login', loginUser);

router.get('/verify', protect, (req, res) => {
    res.json({ message: 'Token is valid', user: req.user });
});
export default router;