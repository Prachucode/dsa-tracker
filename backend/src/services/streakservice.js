import {User} from
"../models/profilemodel.js";

import {Problem} from
"../models/problemmodel.js";
// will run this function after normlizing and after bulkwrite 
export const
updateStreak =
async(userId)=>{

 const problems =

 await Problem.find({

  user:userId,

  status:"Solved"
 })
 .sort({

  createdAt:-1
 });

 if(
  !problems.length
 ){

  await User
  .findByIdAndUpdate(

   userId,

   {
    streak:0
   }
  );

  return;
 }

 const solvedDays =
 new Set();

 problems.forEach(
  problem=>{

   solvedDays.add(

    new Date(
     problem
     .createdAt
    )
    .toDateString()
   );
  }
 );

 let streak = 0;

 let currentDay =
 new Date();

 while(true){

  const day =

  currentDay
  .toDateString();

  if(
   solvedDays
   .has(day)
  ){

   streak++;

   currentDay
   .setDate(

    currentDay
    .getDate()-1
   );

  }else{

   break;
  }
 }

 await User
 .findByIdAndUpdate(

  userId,

  {
   streak
  }
 );
};