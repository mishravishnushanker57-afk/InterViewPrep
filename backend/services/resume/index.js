import express from "express"
import dotenv, { configDotenv } from "dotenv"
import { connectDB } from "./config/db.js";

dotenv.config()

const app=express();

app.use(express.json())


const PORT=process.env.PORT || 6001;
app.get("/" ,(req,res)=>{
    res.send("Hello from resume")
})


app.listen(PORT ,()=>{
    console.log(`Resume started on ${PORT}`)
   connectDB();
})
