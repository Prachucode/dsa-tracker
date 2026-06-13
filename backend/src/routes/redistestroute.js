import { Router } from 'express'
import { redistest } from '../controllers/redistest.js'
const router = Router()
router.route('/test').get(redistest)
export default router