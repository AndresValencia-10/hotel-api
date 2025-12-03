import { Router } from 'express';
import userRoutes from './user.route.js';
import categoryRoutes from './category.route.js';
import hotelRoutes from './hotel.route.js';
import favoritesRoutes from './favorite.route.js';
import bookingRoutes from './booking.routes.js';

const router = Router();

router.get('/', (req, res) => {
	res.json({ message: 'Welcome to the API' });
});

router.use(userRoutes);
router.use(categoryRoutes);
router.use(hotelRoutes);
router.use(favoritesRoutes);
router.use(bookingRoutes);

export default router;
