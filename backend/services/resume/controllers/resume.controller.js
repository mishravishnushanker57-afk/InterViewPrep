
import extractText from "../config/pdf.js";
import { resumeAgent } from "../agents/resume.agent.js";
import Resume from "../models/resume.models.js";
import redis from "../../../shared/redis/redis.js";
import fs from "fs/promises";
import { unlink } from "node:fs/promises";

export const uploadResume = async (req, res) => {
    const file = req.file;

    try {
        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Resume PDF is required"
            });
        }

        const userId = req.headers["x-user-id"];

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "UserId is required"
            });
        }

        const resumeText = await extractText(file.path);

        const aiResponse = await resumeAgent(resumeText);

        const resumeData = JSON.parse(aiResponse);

        let resume = await Resume.findOne({ userId });

        if (resume) {
            Object.assign(resume, {
                ...resumeData,
                extractedText: resumeText
            });

            await resume.save();
        } else {
            resume = await Resume.create({
                userId,
                extractedText: resumeText,
                ...resumeData
            });
        }

        await redis.set(
            `resume:${userId}`,
            JSON.stringify(resume)
        );

        await unlink(file.path);

        return res.status(200).json({
            success: true,
            message: "Resume analyzed successfully",
            data: resume
        });

    } catch (error) {
        console.log(error);

        if (file) {
            await unlink(file.path).catch(() => {});
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const getResume = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "UserId is required"
            });
        }

        const cache = await redis.get(`resume:${userId}`);

        if (cache) {
            return res.status(200).json({
                success: true,
                source: "redis",
                data: JSON.parse(cache)
            });
        }

        const resume = await Resume.findOne({ userId });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        await redis.set(
            `resume:${userId}`,
            JSON.stringify(resume)
        );

        return res.status(200).json({
            success: true,
            source: "MongoDB",
            data: resume
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
