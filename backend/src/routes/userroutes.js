import { Router } from 'express'
import {registeruser, loginuser, logoutuser} from '../controllers/authcontrollers.js'
import { limit } from '../middlewares/ratelimiter.js'
const router = Router()

// completes the routing for our request (url is created)-> post request send to the controller code
// route for registering user 
router.route('/register').post(limit, registeruser)
// route for logging in user
router.route('/login').post(limit, loginuser)
router.route('/logout').post(limit, logoutuser)
//url -> http://localhost:4000/api/v1/users/register
//url -> http://localhost:4000/api/v1/users/login

// /users will have the complete user model defined in usermodel.js

export default router