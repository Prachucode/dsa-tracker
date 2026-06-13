import { redis } from "../config/redis.js";


// get cache
// set cache
// delete cache -> invalidate cache

export const getcache = async(cachekey) => {
try{
    const data = await redis.get(cachekey)

    if(!data) return null;

    return JSON.parse(data)
}catch(error){
    return error.message
}
}

export const setcache = async(cachekey, data) => {
    try{
        await redis.set(cachekey, JSON.stringify(data), EX, 600)
    }catch(error){
        return error.message
    }

}

//invalidate cache
// call this at the problem controller 
export const invalidatecache = async(userid) => {
    try{
        await Promise.all([
    redis.del(
    `dashboard:
    ${userId}`
   ),

   redis.del(
    `weak-topics:
    ${userId}`
   ),

   redis.del(
    `topic-analysis:
    ${userId}`
   ),

   redis.del(
    `difficulty:
    ${userId}`
   )
        ])
    }catch(error){
        return error.message
    }
}