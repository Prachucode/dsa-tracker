import express from "express"
import helmet from "helmet"
const app = express() // create a express app
//routes import 
import userroutes from './routes/userroutes.js'
import problemroutes from './routes/problemroutes.js'
app.use(express.json()) // middleware to interpret that the request is in form of json

app.use(helmet()); // adds security layers to the response headers
app.use("/api/v1/users", userroutes)
app.use("/api/v1/problems", problemroutes)
export default app
