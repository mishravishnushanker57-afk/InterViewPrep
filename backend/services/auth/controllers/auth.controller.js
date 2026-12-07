
import { app } from "../config/firebase.js"
import { getAuth } from "firebase-admin/auth"
import User from "../models/user.model.js"
import crypto from "crypto"
import redis from "../../../shared/redis/redis.js"

export const GoogleAuth = async (req, res) => {
    try {
        const { token } = req.body

        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Firebase token is required"
            })
        }

        const decoded = await getAuth(app).verifyIdToken(token)

        let user = await User.findOne({
            firebaseUid: decoded.uid
        })

        if (!user) {
            user = await User.create({
                firebaseUid: decoded.uid,
                name: decoded.name,
                email: decoded.email
            })
        }

        const sessionId = crypto.randomUUID()

        await redis.set(
            `session:${sessionId}`,
            JSON.stringify({
                userId: user._id,
                name: user.name,
                email: user.email,
                interviewCoin: user.interviewCoins
            }),
            "EX",
            7 * 24 * 60 * 60
        )

        res.cookie("session", sessionId, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/"
        })

        return res.status(200).json({
            success: true,
            user
        })

    } catch (error) {
        console.error("GOOGLE AUTH ERROR:", error)

        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


export const Logout = async (req, res) => {
    try {
        const sessionId = req.cookies?.session

        if (sessionId) {
            await redis.del(`session:${sessionId}`)
        }

        res.clearCookie("session", {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            path: "/"
        })

        return res.status(200).json({
            success: true,
            message: "Logout Successfully"
        })

    } catch (error) {
        console.error("LOGOUT ERROR:", error)

        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
