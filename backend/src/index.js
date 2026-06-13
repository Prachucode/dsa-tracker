import dotenv from "dotenv"
import connectdb from "./config/database.js"
import app from "./app.js"
import {connectredis} from "./config/redis.js"
dotenv.config({
    path: './.env'
})

const startserver = async() => {
    try{
     await connectdb()
     await connectredis()
     app.on("error", (error) => {
        console.log("ERROR", error);
        throw error
     })

     app.listen(process.env.PORT || 8000, () => {
        console.log(`server running`)
     })
     app.listen(process.env.redis_url ||' redis://localhost:6379', () => {
        console.log(`redis server running on port: ${process.env.redis_port}`)
     })
    } catch(error){
     console.log("Mongodb connection failed", error);
    }
}




startserver();

// we will start the worker here
import { syncWorker } from "./workers/syncworker.js";

syncWorker.on("completed", (job) => {
    console.log(`Job with id ${job.id} has been completed`);
})

syncWorker.on("failed", (job, err) => {
    console.log(`Job with id ${job.id} has failed with error ${err.message}`);
})