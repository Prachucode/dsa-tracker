import {Problem} from "../models/problemmodel.js";
import { User } from "../models/profilemodel.js";
import updateStreak from "../utils/streakcounter.js"

import { syncQueue } from "../queues/syncqueue.js";
// manual entry now -> later fetch the problem through api's
export const createProblem =
  async (req, res) => {
    try {
      const {
        title,
        platform,
        difficulty,
        topic,
        status,
        attempts,
        timeTaken,
        notes,
      } = req.body;

      const problem =
        await Problem.create({
          title,
          platform,
          difficulty,
          topic,
          status,
          attempts,
          timeTaken,
          note,

          user: req.user.id, // fetch from the jwt payload
        });
        await invalidatecache(req.user._id) // invalidate cache after creating a problem
        updateStreak(req.user._id)
      return res.status(201).json({
        success: true,
        message:
          "Problem created successfully",
        data: problem,
        streakcount: User.streak
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };
export const readproblems = async(req, res) => {
    try {
      // concept -> query is a object & page sort etc are its key elements
        // apply filtering sorting and pagination

        // advance filtering and filtering together 
        let queryobj = {...req.query} // a temporary copy for the mongodb query
        // actual request query won't add
        const excludefields = ['page', 'limit', 'sort', 'fields']
        // we would delete these elements from the duplicate object
        excludefields.forEach(element => delete queryobj[element])

        let querystr = JSON.stringify(queryobj)

      // we will define a regex for finding the gte, lte, lt, gt advance filter methods
        queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);

        // 4. Parse back to JSON and execute database query
        // This object now holds both exact matches and advanced operators safely
        let query = Problem.find(JSON.parse(queryStr));


        // whole actual query object is returned here 

        query = req.query.sort ? query.sort(req.query.sort.split(',').join(' ')): query.sort('-solvedAt')

        // pagination 
        const pagecnt = req.query.page*1 || 1
        const limit = req.query.lastpage*1 || 5 // no of pages in each PAGE
        const skippagescnt = (pagecnt - 1)*limit

        query = query.skip(skip).limit(limit)
// error handling different to sort 
        if (req.query.page) {
      const problemCount = await Problem.countDocuments()
      if (skip >= problemCount)
        throw new Error(' There are no records to display!!')
    }
        const problems = await query

        if(problems.length === 0) return res.status(404).json({message: "No problems added"})

        res.status(404).json({problems})
    }
    catch(error){
        return res.status(500).json({
        success: false,
        message:
          error.message, // message from throw gets showed here
      })
    }

}
export const deleteproblem = async(req,res) => {
    try{
        // find the problem by id and delete it
        const problem = await Problem.findByIdAndDelete(req.params.id)

        if(!problem) return res.status(404).json({message: "Problem not found"})
        await invalidatecache(req.user._id) // invalidate cache after deleting a problem
        res.status(201).json({
            message: 'Problem deleted'
        })

    }
    catch(error){
        return res.status(500).json({
        success: false,
        message:
          error.message,
      })
    }
}
// 
export const
syncProblems =
async(req,res)=>{

 try{

  const userId =
  req.user.id; // serve as the job payload

  await syncQueue
  .add(

   "codeforces-sync",

   {
    userId
   }
  );

  return res
  .status(200)
  .json({

   success:true,

   message:
   "Sync started"
  });

 }catch(error){

  return res
  .status(500)
  .json({

   success:false,

   message:
   error.message
  });
 }
};