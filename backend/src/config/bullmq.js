// we will establish a connection between bullmq and redis here through ioredis

import ioredis from "ioredis";

export const redisConnection = new ioredis({
  host: process.env.redis_url,
  port: process.env.redis_port,
  maxRetriesPerRequest: null, // disable retries
})

// connecting bullmq to redis