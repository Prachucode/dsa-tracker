import { Router } from 'express'

import {createProblem, readproblems, deleteproblem} from '../controllers/problemcontroller.js'
import { limit } from '../middlewares/ratelimiter.js'

import {protect} from '../middlewares/jwtauth.js'
const router = Router()

router.route('/read').get(protect, readproblems)
router.route('/delete').delete(protect, deleteproblem)
router.route('/createproblem').post(protect, createProblem)

export default router