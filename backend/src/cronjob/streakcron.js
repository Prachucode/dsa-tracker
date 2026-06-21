import cron from "node-cron";
import {User} from "../models/profilemodel.js";
import { Problem } from "../models/problemmodel.js";
// mainly we deal with javascript Date object 
export const streakcron = () => {
    // cron.schedule method followed by a callback function

    cron.schedule("0 0 * * *", async() => {
        // logic that will run regularly in the mentioned time
        try{

            const yesterday = new Date()

            yesterday.setDate(
                yesterday.getDate() - 1
            )

            yesterday.setHours(0, 0, 0 , 0)

             await User.updateMany(
        // condtion object 
          {
            solvedAt:
              {
                $lt:
                  yesterday, // filter 
              },
          },
          // change object if condition satisfies
          {
            streak: 0, // update if filter condition satisfies
          }
        );

        console.log(
          "Streak reset complete"
        );
      } 

        
        catch(error){
            message: error.message
        }
    })
}