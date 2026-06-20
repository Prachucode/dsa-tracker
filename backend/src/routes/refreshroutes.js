// import { refreshaccesstoken } from "../controllers/refreshaccesstoken.js";
import { syncrefresh } from "../utils/syncrefreshcheck.js";
import {protect} from '../middlewares/jwtauth.js'

import express from "express";

const router = express.Router();
router.route('/refresh').post(protect, syncrefresh)
// router.route('/refresh').get(refreshaccesstoken)

export default router