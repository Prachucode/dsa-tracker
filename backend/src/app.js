import express from "express"
import helmet from "helmet"
import cookieParser from "cookie-parser"
const app = express() // create a express app
//routes import 
import userroutes from './routes/userroutes.js'
import problemroutes from './routes/problemroutes.js'
import analyticsRoutes from './routes/analyticsroute.js'
import difficulty from './routes/analyticsroute.js'
import refreshroutes from './routes/refreshroutes.js'
app.use(express.json()) // middleware to interpret that the request is in form of json

app.use(helmet()); // adds security layers to the response headers
app.use("/api/v1/users", userroutes)
app.use("/api/v1/problems", problemroutes)

app.use(cookieParser()) // to parse the cookie from the request header and add it to the req object for further use


app.use("/api/analytics", analyticsRoutes);
app.use("/api/analytics", difficulty);
app.use("/api/verify", refreshroutes)
import { streakcron } from "./cronjob/streakcron.js"

import redistest from "./routes/redistestroute.js"

app.use("/api/redistest", redistest)
streakcron();
export default app
