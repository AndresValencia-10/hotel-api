import { create, getAll, remove } from '../controllers/image.controller.js';
import { Router } from 'express';
import upload from '../middlewares/upload.js';

const router = Router();

router.route('/images').get(getAll).post(upload.single('image'), create);

router.route('/images/:id').delete(remove);

export default router;
