// middleware for api security
// normal rate limiter for each server
import rateLimit from 'express-rate-limit'

export const limit = rateLimit({
    windowMs: 20*60*1000, // in 20 minutes only 1000 requests are allowed from a single ip address

    max: 100

})
