import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import resumeRouter from "./routes/resume.route.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello from resume");
});

app.use("/", resumeRouter);

const PORT = process.env.PORT || 6001;

app.listen(PORT, () => {
    console.log(`Resume started on ${PORT}`);
    connectDB();
});