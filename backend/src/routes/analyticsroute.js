import express
from "express";

import protect
from "../middlewares/jwtauth.js";
import {refreshaccesstoken} from "../middlewares/refreshaccesstoken.js"
import {
 dashboardAnalytics,
} from
"../controllers/analyticscontroller.js";

import {
 difficultyanalytics,
} from
"../controllers/analyticscontroller.js";
const router =
express.Router();

import {
    topicAnalytics
} from "../controllers/analyticscontroller.js"

import {
    weaktopicanalytics
} from "../controllers/analyticscontroller.js"

router.get(
 "/dashboard",
 protect, refreshaccesstoken,
 dashboardAnalytics
);
router.get(
 "/difficulty",
 protect, refreshaccesstoken,
 difficultyanalytics
);
router.get(
 "/topic",
 protect, refreshaccesstoken,
 topicAnalytics
);
router.get(
 "/weaktopic",
 protect, refreshaccesstoken,
 weaktopicanalytics
);


export default router;