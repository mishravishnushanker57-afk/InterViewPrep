import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import interviewRoutes from "./routes/interview.route.js";
const app = express();



dotenv.config();


app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello from interview");
});

app.use("/api/interview", interviewRoutes);

const PORT = process.env.PORT || 6003;

app.listen(PORT, () => {
    console.log(`interview started on ${PORT}`);
    connectDB();
});