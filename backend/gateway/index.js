import express from "express"
import dotenv, { configDotenv } from "dotenv"
dotenv.config()
import proxy from "express-http-proxy";
import cookieParser from "cookie-parser";
import cors from "cors"
import morgan from "morgan"
import { isAuth } from "./middleware/isAuth.js";
import { getCurrentUser } from "./controllers/user.controller.js";
import { proxyWithHeaders } from "./utils/proxyWithHeaders.js";

const app=express();


app.use(cors({
    origin: "http://localhost:5173",
    credentials:true
}))

app.use(express.json())

app.use(morgan("dev"))
app.use(cookieParser())

const PORT=process.env.PORT || 6000;
app.get("/" ,(req,res)=>{
    res.send("Hello from Gateway")
})

app.use("/api/auth" , proxy(process.env.AUTH_SERVICE_URL))
app.use("/api/resume" ,isAuth, proxyWithHeaders(process.env.RESUME_SERVICE_URL))
app.use("/api/interview" ,isAuth, proxyWithHeaders(process.env.INTERVIEW_SERVICE_URL))
app.get("/api/me",isAuth,getCurrentUser)


app.listen(PORT ,()=>{
    console.log(`gateway started on ${PORT}`)
})
