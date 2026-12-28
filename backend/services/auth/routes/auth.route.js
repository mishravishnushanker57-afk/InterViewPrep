import express from "express"
import { GoogleAuth, Logout, useCoins } from "../controllers/auth.controller.js"

const authRouter = express.Router()


authRouter.post("/login",GoogleAuth);

authRouter.get("/logout",Logout);
authRouter.post("/user-coins" ,useCoins)

export default authRouter
