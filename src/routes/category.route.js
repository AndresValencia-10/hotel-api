import { Router } from 'express'
import { getAll, create, getOne, remove, update } from '../controllers/category.controller.js'
import { auth } from '../middlewares/auth.js'

const router = Router()

router.route('/categories')
  .get(getAll)
  .post(auth, create)

router.route('/categories/:id')
  .get(getOne)
  .delete(auth, remove)
  .put(auth, update)

export default router