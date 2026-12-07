import express from "express"
import { upload } from "../middleware/multer"
import { uploadResume } from "../controllers/resume.controller"


const resumeRouter = express.Router()

resumeRouter.post("/upload", upload.single("resume") ,uploadResume)

resumeRouter.get("/get-resume" , getResume)

export default resumeRouter;
