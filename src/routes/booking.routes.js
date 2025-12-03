import { Router } from 'express';
import {
	getBookings,
	getBookingById,
	createBooking,
	updateBooking,
	deleteBooking,
} from '../controllers/booking.controller.js';

import auth from '../middlewares/auth.middleware.js'; // ajusta si tu auth está en otro sitio

const router = Router();

// Todas requieren autenticación (como en la imagen que enviaste)
router.get('/', auth, getBookings);
router.get('/:id', auth, getBookingById);
router.post('/', auth, createBooking);
router.put('/:id', auth, updateBooking);
router.delete('/:id', auth, deleteBooking);

export default router;
