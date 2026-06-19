import { refreshaccesstoken } from "../controllers/refreshaccesstoken.js";
import { syncrefresh } from "../utils/syncrefreshcheck.js";
import express
from "express";

const router = express.Router();
router.route('/refresh').post(syncrefresh)
// router.route('/refresh').get(refreshaccesstoken)

export default router