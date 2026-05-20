// middleware for api security

import rateLimit from 'express-rate-limit'

export const limit = rateLimit({
    windowMs: 20*60*1000,

    max: 1000

})
