import { Queue } from "bullmq";
import ioredis from "ioredis";

const redisconnection = new ioredis()
export const syncQueue = new Queue("syncQueue", {
  connection: redisconnection,
});