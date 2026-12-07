import express from "express"
import dotenv, { configDotenv } from "dotenv"
import { connectDB } from "./config/db.js";
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser";
dotenv.config()

const app=express();

app.use(express.json())
app.use(cookieParser())

const PORT=process.env.PORT || 6001;
app.get("/" ,(req,res)=>{
    res.send("Hello from auth")
})



app.use("/",authRouter)


app.listen(PORT ,()=>{
    console.log(`auth started on ${PORT}`)
    connectDB()
})
