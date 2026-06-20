import {Worker} from "bullmq";

import { Problem } from "../models/problemmodel.js";

import {User} from "../models/profilemodel.js";

import { fetchCodeforcesData } from "../services/cfservices.js";

import { cfnormalizer } from "../normalizers/cfnormalizer.js";

import ioredis from "ioredis"
const redisconnection = new ioredis({maxRetriesPerRequest: null});

import { updateStreak } from "../services/streakservice.js";
import { invalidatecache } from "../utils/redisutils.js";
import { syncQueue } from "../queues/syncqueue.js";
export const syncWorker = new Worker(
    "syncQueue",
    async (job) => {
        try{
        const { userId } = job.data;
        const user =

   await User
   .findById(
    userId
   );

   if(
    !user
    ?.cfhandle
   ){

    return;
   }

   const submissions = await fetchCodeforcesData(
    user.cfhandle
   );
   const solved = submissions.filter(
    (submission) =>
      submission.verdict === "OK"
   );
   // normalize the data according to our schema and then bulk write to the database
   const normalized = solved.map(
    (submission) =>
      cfnormalizer(
        submission, userId
      )
   );
   console.log(normalized)
   await Problem.bulkWrite(
    normalized.map((problem) => ({
      updateOne: {  
        filter: {
          problemId: problem.problemId, // problemid from the codeforces api
          user: userId
          },
        update: {
          $set: {
            ...problem,
            cfhandle: user.cfhandle
          } // include user's cfhandle on the problem document
        },
        upsert: true
      }
    }))
   );     
   // delete the old cache
   await invalidatecache(userId)

   await updateStreak(userId); // update streak after syncing the problems
    }catch(error){
        console.error("Error in sync worker:", error);
    }
},
{
  connection: redisconnection,
}
)