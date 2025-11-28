import {
	getAll,
	create,
	getOne,
	remove,
	update,
} from '../controllers/favorite.controller.js';
import { Router } from 'express';
import { auth } from '../middlewares/auth.js';

const router = Router();

router.use(auth);
router.route('/favorites').get(getAll).post(create);

router.route('/favorites/:id').get(getOne).delete(remove).put(update);

export default router;
