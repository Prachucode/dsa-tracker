import {Problem} from "../models/problemmodel.js";
import {User} from "../models/profilemodel.js";


export const getDashboardAnalytics =
async (userId) => {

  const [
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    totalProblems,
    revisionDue,
    user,
  ] = await Promise.all([

    Problem.countDocuments({
      user: userId,
      status: "Solved",
    }),

    Problem.countDocuments({
      user: userId,
      status: "Solved",
      difficulty: "Easy",
    }),

    Problem.countDocuments({
      user: userId,
      status: "Solved",
      difficulty: "Medium",
    }),

    Problem.countDocuments({
      user: userId,
      status: "Solved",
      difficulty: "Hard",
    }),

    Problem.countDocuments({
      user: userId,
    }),

    // User.findById(userId)
    //   .select(
    //     "currentStreak"
    //   ),
  ]);

  return {
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    totalProblems,
    revisionDue,
    // currentStreak:
    //   user.currentStreak,
  };
};

// aggregation pipeline for difficulty analytics

export const getDifficultyAnalytics = async(userId) => {
   const difficultyStats =  await Problem.aggregate([
        {
            $match: {
                user: userId,
                status: "Solved",
            },
        },

        {
            $group: {
                _id: "$difficulty",
                
                count: {
                    $sum : 1 // increment by 1
                }
            }
        }
          ])
         const result = {

  easy: {
   count: 0,
   percentage: 0,
  },

  medium: {
   count: 0,
   percentage: 0,
  },

  hard: {
   count: 0,
   percentage: 0,
  },
 };
 
const totalsolved = difficultyStats.reduce((sum, element) => {
    sum + element.count , 0 
})


 difficultyStats.forEach(
 (element)=>{

 const difficulty =
 element._id
 .toLowerCase();

 result.difficulty = {

 count:
 element.count,

 percentage:
 totalsolved
 ? (
 element.count /
 totalsolved
 ) * 100
 : 0,
 };
 });
  

 return { ... result , totalsolved}
}



export const
getTopicAnalytics =
async (userId)=>{

 const topics =
 await Problem.aggregate([

 {

  $match: {

   user: userId,

   status:"Solved",
  },
 },

 {
  $unwind:
  "$topic",
 },

 {
  $group: {

   _id:
   "$topic",

   solved: {
    $sum:1,
   },
  },
 },

 {
  $sort: {
   solved:-1,
  },
 },

 {
  $project: {

   _id:0,

   topic:"$_id",

   solved:1,
  },
 },
 ]);

 return topics;
};

export const
getweaktopicanalytics =
async (userId)=>{

 const topics =
 await Problem.aggregate([

 {

  $match: {

   user: userId,
  },
 },

 {
  $unwind:
  "$topic",
 },

 {
  $group: {

   _id:{
   topic: "$topic",
   difficulty: "$difficulty"
   },

   totalsolved: {
    $sum:1,
   },

   Avgattempts: {
    $avg: "$attempts"
   },

    solvedproblems: {
    $sum : {
        $cond : [{
            $eq: [
                "$status", solved // that means truth condition is that status is solved
            ]
        }   
        , 1, 0 // that means if condition true + 1 or + 0
    ]
    }

    
    }
    }
  },
 

 {
  $sort: {
   solved:-1,
  },
 },

 {
  $project: {

   _id:0,

   topic:"$_id.topic",
    
   difficulty: "$_id.difficulty",

   totalsolved:1,

   Avgattempts: 1,

   solvedproblems: 1
  },
 },

 ]);


 topics.forEach((element) => {
    const topicname = element.topic
    const difficulty = element.difficulty.toLowerCase()

    const topicMap = {} // each topic stats will be stored as an object

    //kind of defining the object

    if(!topicMap[topicname]){
        topicMap[topicname] = {
        topicname,

        solvedproblems: 0,

        attempts: 0,

        difficulty: {
            easy: 0,
            medium: 0,
            hard: 0
        }


        
        }


}
const completionRate =

element.totalsolved

?

(
 element.solvedproblems
 /
 element.totalsolved
) * 100

: 0;

// totalsolved is for the attempts while solved is for the accepted solutions
topicMap[topicname].solved += item.solvedproblems;

topicMap[topicname].attempts += item.Avgattempts;

topicMap[topicname].difficulty[difficulty] += Math.round(completionRate); // for each difficulty how much 
 })

 const weaktopics = Object.values(topicMap).map((topic) => {
     const easy =
 topic.difficulty.easy;

 const medium =
 topic.difficulty.medium;

 const hard =
 topic.difficulty.hard;

 const weaknessScore =

 topic.attempts

 +

 (100 -
 medium)/20

 +

 (100 -
 hard)/10

 -

 topic.solvedproblems;

 return {

  topic:
  topic.topicname,

  solved:
  topic.solvedproblems,

  avgattempts:
  Math.round(
   topic.attempts
  ),
  weaknessScore:
  Math.round(
   weaknessScore
  )
}
 })

weaktopics.sort((a,b) => {
    b.weaknessScore - a.weaknessScore

    // for ascending -> a.weaknessscore - b.weaknessscore

})

return weakTopics
.slice(0,5);

}
