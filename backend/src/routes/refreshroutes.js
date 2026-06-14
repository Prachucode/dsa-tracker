import { refreshaccesstoken } from "../controllers/refreshaccesstoken.js";
import express
from "express";

const router =
express.Router();

router.route('/refresh').get(refreshaccesstoken)

export default router