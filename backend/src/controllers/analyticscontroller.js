import {
  getDashboardAnalytics,
} from "../analytics/analyticsService.js";
import { redis } from "../config/redis.js";
import { getDifficultyAnalytics } from "../analytics/analyticsService.js";
import { setcache } from "../utils/redisutils.js";
import { getcache } from "../utils/redisutils.js";
export const
dashboardAnalytics =
async (req, res) => {

  try {
    const cacheKey =
`dashboard:
${userId}`;

const cachedData =

await getcache(cacheKey);

if(cachedData){
  return res.status(200).json({
    dashboardAnalytics : JSON.parse(cachedData)
  })
}
  
    const analytics =
    await getDashboardAnalytics(
      req.user.id
    );
  await setcache(

   cacheKey,

   analytics
  );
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
    try {
          const cacheKey =
`difficultyanalytics:
${userId}`;

const cachedData =

await getcache(cacheKey);
if(cachedData){
  return res.status(200).json({
    difficultyanalytics : JSON.parse(cachedData)
  })
}
        const data =
 await
 getDifficultyAnalytics(
   req.user.id
 );
await setcache(
 cacheKey,
 data
);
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

 try {
 const cacheKey =
`topicanalytics:
${userId}`;

const cachedData =

await getcache(cacheKey);
if(cachedData){
  return res.status(200).json({
    topicanalytics : JSON.parse(cachedData)
  })
}
 const data =
 await
 getTopicAnalytics(
  req.user.id
 );
await setcache(
 cacheKey,

 JSON.stringify(
  data
 ),

 {
  EX:600
 }
);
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

 try {

 const cachekey = `weaktopis:${req.user.id}`

 // first check for cache hit or cache miss
 const cachedata = await redis.get(cachekey)
 // if cache hit
 if(cachedata){
  JSON.parse(cachedata)
  return res
 .status(200)
 .json({

 success:true,
 cachedata
 
 });
 }
 // if cache miss
 else{
 const data = await
 getweaktopicanalytics(
  req.user.id
 );
 await redis.set(cachekey, JSON.stringify(data), EX, 600) 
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

