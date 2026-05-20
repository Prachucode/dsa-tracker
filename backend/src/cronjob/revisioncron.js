import cron from "node-cron";
import {revision} from "../models/revisionmodel.js";

const revisionCron = () => {
  cron.schedule(
    "0 0 * * *",

    async () => {
      try {

        const today =
          new Date();
        today.setHours(
          0,
          0,
          0,
          0
        );

        await revision.updateMany(
          {
            revisionDate: {
              $lte: today,
            },

            completed:
              false,
          },

          {
            isdue: true,
          }
        );

        
      } catch (error) {
        console.log(
          error.message
        );
      }
    }
  );
};

export default revisionCron;