import {
  getDashboardAnalytics,
} from "../analytics/analyticsService.js";
import { redis } from "../config/redis.js";
import { getDifficultyAnalytics } from "../analytics/analyticsService.js";
import { getTopicAnalytics } from "../analytics/analyticsService.js";
import { getweaktopicanalytics } from "../analytics/analyticsService.js";
import { setcache } from "../utils/redisutils.js";
import { getcache } from "../utils/redisutils.js";


export const
dashboardAnalytics =
async (req, res) => {
const userId = req.user.id
  try {
    const cacheKey = `dashboard:${userId}`;

const cachedData = await getcache(cacheKey);
console.log(cachedData)
if(cachedData){
  return res.status(200).json({
    success: true,
    data: cachedData,
  })
}
  
    const analytics = await getDashboardAnalytics(req.user.id);
    await setcache(cacheKey, analytics);
    return res
      .status(200)
      .json({
        success: true,
        data: analytics,
      });

  } catch (error) {

    return res
      .status(500)
      .json({
        success: false,
        message:
          error.message,
      });
  }
};

export const difficultyanalytics = async(req,res) => {
  const userId = req.user.id
    try {
          const cacheKey = `difficultyanalytics:${userId}`;

const cachedData = await getcache(cacheKey);
console.log(cachedData)
if(cachedData){
  return res.status(200).json({
    success: true,
    data: cachedData,
  })
}
        const data = await getDifficultyAnalytics(req.user.id);
        await setcache(cacheKey, data);
 return res
 .status(200)
 .json({

 success:true,

 data,
 });
    } catch (error) {
        return res
 .status(500)
 .json({

 success:false,

 message:
 error.message,
 });
    }
}

export const
topicAnalytics =
async(req,res)=>{
const userId = req.user.id
 try {
 const cacheKey = `topicanalytics:${userId}`;

const cachedData = await getcache(cacheKey);
if(cachedData){
  return res.status(200).json({
    success: true,
    data: cachedData,
  })
}
 const data = await getTopicAnalytics(req.user.id);
 await setcache(cacheKey, data);
 return res
 .status(200)
 .json({

 success:true,

 data,
 });

 } catch(error){

 return res
 .status(500)
 .json({

 success:false,

 message:
 error.message,
 });
 }
};

export const
weaktopicanalytics =
async(req,res)=>{
const userId = req.user.id
 try {

 const cachekey = `weaktopis:${req.user.id}`

 // first check for cache hit or cache miss
 const cachedata = await redis.get(cachekey)
 // if cache hit
 if(cachedata){
  const parsedData = JSON.parse(cachedata)
  return res
 .status(200)
 .json({

 success:true,
 data: parsedData,
 
 });
 }
 // if cache miss
 else{
 const data = await
 getweaktopicanalytics(
  req.user.id
 );
 await redis.set(cachekey, JSON.stringify(data), { EX: 600 }) 
 return res
 .status(200)
 .json({

 success:true,
 data
 
 });
 }
 

 } catch(error){

 return res
 .status(500)
 .json({

 success:false,

 message:
 error.message,
 });
 }
};

