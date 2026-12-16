import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";
import {errorHandler} from "./data/assets.js";
import {connectDB} from "./config/db.js";
import authRouter from "./routes/authroutes.js";
import botRouter from "./routes/botRoues.js";

const app = express()
app.use(express.static("public"));
app.use(cors({
    origin: process.env.CLIENT_URL, credentials: true
}))
app.use(cookieParser())
app.use(express.json())


app.get("/", (_req,res)=>res.send("Server is Live"))
app.use("/api/auth", authRouter)
app.use("/api/bots", botRouter)



app.use(errorHandler)
connectDB()
const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})