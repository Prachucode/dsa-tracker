import express
from "express";

import protect
from "../middlewares/jwtauth.js";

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
 protect,
 dashboardAnalytics
);
router.get(
 "/difficulty",
 protect,
 difficultyanalytics
);
router.get(
 "/topic",
 protect,
 topicAnalytics
);
router.get(
 "/weaktopic",
 protect,
 weaktopicanalytics
);


export default router;