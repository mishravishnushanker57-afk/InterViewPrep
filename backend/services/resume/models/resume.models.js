
import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
       // ref: "User",
        required: true,
        index: true
    },

    extractedText: {
        type: String,
       required: true,
    },
    score :{
        type: Number,
        required:true,
    },

    summary: {
        type: String,
        default: "",
    },
    name: {
        type:String,
        default: "",
    },
    email:{
        type: String,
        default: ""
    },

    phone:{

    type: String,
    default: "",

    },
    education:{
    type : [String],
    default : [],
    },
    skills:{
       type: [String],
       default: []
    },
    projects:{
        type:[String],
        default:[]
    },
    experience:{
        type: [String],
        default:[],
    },
    strengths: {
        type : [String],
        default: [],
    },
    weakness : {
        type: [String],
        default :[],
    },
    missingSkills:{
        type:[String],
        default:[]
    },
    suggestedRole:{
     type: String,
     default: "",
    },
    recommendations:{
        type: [String],
        default: [],
    }
}, { timestamps: true });

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
