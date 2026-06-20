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
        await redis.set(cachekey, JSON.stringify(data), { EX: 600 })
    }catch(error){
        return error.message
    }

}

//invalidate cache
// call this at the problem controller 
export const invalidatecache = async(userid) => {
    try{
        await Promise.all([
    redis.del(`dashboard:${userid}`),
    redis.del(`difficultyanalytics:${userid}`),
    redis.del(`topicanalytics:${userid}`),
    redis.del(`weaktopis:${userid}`),
        ])
    }catch(error){
        return error.message
    }
}