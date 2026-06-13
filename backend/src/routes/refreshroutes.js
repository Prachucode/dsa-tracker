import { refreshaccesstoken } from "../controllers/refreshaccesstoken.js";
import express
from "express";

const router =
express.Router();

router.route('/refresh').post(refreshaccesstoken)

export default router