
import { app } from "../config/firebase.js";
import { getAuth } from "firebase-admin/auth";
import User from "../models/user.model.js";
import crypto from "crypto";
import redis from "../../../shared/redis/redis.js";

export const GoogleAuth = async (req, res) => {
    try {
        const { token } = req.body;

        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Firebase token is required"
            });
        }

        const decoded = await getAuth(app).verifyIdToken(token);

        let user = await User.findOne({
            firebaseUid: decoded.uid
        });

        if (!user) {
            user = await User.create({
                firebaseUid: decoded.uid,
                name: decoded.name,
                email: decoded.email
            });
        }

        const sessionId = crypto.randomUUID();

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
        );

        res.cookie("session", sessionId, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/"
        });

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        console.error("GOOGLE AUTH ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const Logout = async (req, res) => {
    try {
        const sessionId = req.cookies?.session;

        if (sessionId) {
            await redis.del(`session:${sessionId}`);
        }

        res.clearCookie("session", {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            path: "/"
        });

        return res.status(200).json({
            success: true,
            message: "Logout successfully"
        });

    } catch (error) {
        console.error("LOGOUT ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const useCoins = async (req, res) => {
    try {
        // 1. Validate session
        const sessionId = req.cookies?.session;

        if (!sessionId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const session = await redis.get(`session:${sessionId}`);

        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Session expired. Please login again."
            });
        }

        const sessionData = JSON.parse(session);

        // 2. Validate action and determine coin cost on backend
        const { action } = req.body;

        const coinCosts = {
            "resume-scorer": 20
        };

        const coins = coinCosts[action];

        if (!coins) {
            return res.status(400).json({
                success: false,
                message: "Invalid action"
            });
        }

        // 3. Atomically deduct coins
        const user = await User.findOneAndUpdate(
            {
                _id: sessionData.userId,
                interviewCoins: { $gte: coins }
            },
            {
                $inc: { interviewCoins: -coins }
            },
            {
                new: true
            }
        );

        if (!user) {
            const existingUser = await User.findById(
                sessionData.userId
            );

            if (!existingUser) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            return res.status(403).json({
                success: false,
                message: "Not enough interview coins",
                interviewCoin: existingUser.interviewCoins
            });
        }

        // 4. Update Redis session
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
        );

        // 5. Send response
        return res.status(200).json({
            success: true,
            message: "Interview coins deducted successfully",
            action,
            interviewCoin: user.interviewCoins
        });

    } catch (error) {
        console.error("USE COINS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
