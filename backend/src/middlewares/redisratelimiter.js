// much advanced 

import { redis } from "../config/redis";

export const ratelimiter = (limit, timewindow) => {
    return async (req, res, next) => {
        try{
        const key = `ratelimit${req.user.id}`

        // requests will be stored under a redis key 
        const requests = await redis.incr(key)

        // first request

        if(requests == 1){
            await redis.expire(key, timewindow)
        }

        if(requests > limit){
            return res.status(429).json({
                message: 'Too many requests'
            })
        }
        next()
    }catch(err){
        next(err)
    }
}
}