import { Queue } from "bullmq";

import { redisConnection } from "../config/bullmq.js";

export const syncQueue = new Queue("syncQueue", {
  connection: redisConnection,
});