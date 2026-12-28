import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import interviewRoutes from "./routes/interview.routes.js";

app.use("/api/interview", interviewRoutes);


dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello from interview");
});


const PORT = process.env.PORT || 6003;

app.listen(PORT, () => {
    console.log(`interview started on ${PORT}`);
    connectDB();
});