
import React, { useRef, useState ,useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
    FiUploadCloud,
    FiFileText,
    FiX,
    FiArrowLeft,
    FiArrowUpRight,
    FiCheckCircle,
    FiShield,
    FiZap,
    FiTarget,
    FiLoader,
    FiUser
} from "react-icons/fi";
import api from "../utils/axios";
import { useDispatch, useSelector } from "react-redux";
import { setResume } from "../redux/resumeSlice";
import { useCoins } from "../apis/user.api";

const Navbar = ({ label }) => {
    const navigate = useNavigate();

    return (
        <motion.nav
            initial={{ y: -25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/80 backdrop-blur-xl"
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">

                <div
                    onClick={() => navigate("/dashboard")}
                    className="flex cursor-pointer items-center gap-3"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-lg font-bold text-white shadow-lg">
                        I
                    </div>

                    <div>
                        <h1 className="text-lg font-bold tracking-tight text-black">
                            InterViewPrep
                        </h1>
                        <p className="text-[10px] font-medium uppercase tracking-[2px] text-gray-400">
                            AI Career Platform
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <span className="hidden text-sm font-medium text-gray-500 sm:block">
                        {label}
                    </span>

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-black hover:bg-black hover:text-white"
                    >
                        <FiArrowLeft />
                        Dashboard
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

const features = [
    {
        icon: FiTarget,
        title: "ATS Score",
        description: "Evaluate how well your resume performs against ATS systems."
    },
    {
        icon: FiZap,
        title: "AI Analysis",
        description: "Get insights into your strengths and areas to improve."
    },
    {
        icon: FiShield,
        title: "Skill Gap Detection",
        description: "Discover missing skills and opportunities to grow."
    }
];






const ScoreRing = ({ score = 0 }) => {
    const value = Math.min(100, Math.max(0, Number(score) || 0));
    const radius = 54;
    const circumference = 2 * Math.PI * radius;

    const color =
        value >= 75 ? "#16a34a" :
        value >= 50 ? "#d97706" :
        "#dc2626";

    return (
        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
            <svg
                viewBox="0 0 128 128"
                className="h-full w-full -rotate-90"
            >
                <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="10"
                />

                <motion.circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{
                        strokeDashoffset:
                            circumference -
                            (value / 100) * circumference
                    }}
                    transition={{
                        duration: 1.6,
                        ease: "easeOut",
                        delay: 0.3
                    }}
                />
            </svg>

            <div className="absolute flex flex-col items-center">
                <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-4xl font-black tracking-tight"
                    style={{ color }}
                >
                    {value}
                </motion.span>

                <span className="text-xs font-semibold text-gray-400">
                    OUT OF 100
                </span>
            </div>
        </div>
    );
};






function Scorer({user,setUser}) {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
  

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);

    const dispatch = useDispatch()
    const {resume} = useSelector((state)=>state.resume)



    const selectFile = (selectedFile) => {
        setMessage("");
        setError(false);

        if (!selectedFile) return;

        const isPDF =
            selectedFile.type === "application/pdf" ||
            selectedFile.name.toLowerCase().endsWith(".pdf");

        if (!isPDF) {
            setFile(null);
            setError(true);
            setMessage("Please upload a PDF file only.");
            return;
        }

        if (selectedFile.size > 10 * 1024 * 1024) {
            setFile(null);
            setError(true);
            setMessage("File size must be less than 10 MB.");
            return;
        }

        setFile(selectedFile);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragging(false);

        const droppedFile = e.dataTransfer.files?.[0];
        selectFile(droppedFile);
    };

    const removeFile = () => {
        setFile(null);
        setMessage("");
        setError(false);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    
    const uploadResume = async () => {
        if (!file) {
            setError(true);
            setMessage("Please select your resume first.");
            return;
        }
    
        try {
            setLoading(true);
            setError(false);
            setMessage("");
    
            // 3. Prepare resume
            const formData = new FormData();
            formData.append("resume", file);
    
            // 4. Upload resume
            const response = await api.post(
                "/api/resume/upload",
                formData
            );
    
            // 5. Store resume analysis in Redux
            dispatch(setResume(response?.data?.data));
    
            // 6. Show success message
            setMessage(
                response.data?.message ||
                "Your resume has been analyzed successfully!"
            );

            // 1. Deduct 20 coins
            const coinResponse = await useCoins({
                action: "resume-scorer"
            });
    
            if (!coinResponse?.success) {
                throw new Error(
                    coinResponse?.message || "Coin deduction failed."
                );
            }
    
            // 2. Update frontend user state
            setUser((prev) => ({
                ...prev,
                interviewCoin: coinResponse?.interviewCoin
            }));
    
        } catch (err) {
            console.error("Resume upload error:", err);
    
            setError(true);
    
            setMessage(
                err.response?.data?.message ||
                err.message ||
                "Something went wrong while analyzing your resume."
            );
    
        } finally {
            setLoading(false);
        }
    };
    

 //if(RESUME IS THERE)

 
 if (resume) {
     const score = Number(resume?.score) || 0;
 
     const scoreStatus =
         score >= 75
             ? { label: "Strong", color: "bg-green-100 text-green-700", dot: "bg-green-500" }
             : score >= 50
             ? { label: "Average", color: "bg-amber-100 text-amber-700", dot: "bg-amber-500" }
             : { label: "Weak", color: "bg-red-100 text-red-700", dot: "bg-red-500" };
 
     // Supports both strings and objects returned by the AI.
     const formatItems = (items) => {
         if (!items) return [];
 
         const list = Array.isArray(items) ? items : [items];
 
         return list.map((item) => {
             if (typeof item === "string") return item;
 
             if (typeof item === "object") {
                 return (
                     item.title ||
                     item.name ||
                     item.skill ||
                     item.text ||
                     item.description ||
                     JSON.stringify(item)
                 );
             }
 
             return String(item);
         });
     };
 
     const analysisSections = [
         {
             title: "Strengths",
             subtitle: "What makes your resume stand out",
             icon: FiCheckCircle,
             iconBg: "bg-green-100",
             iconColor: "text-green-600",
             items: formatItems(resume?.strengths),
             bullet: "bg-green-500",
             empty: "No strengths were returned."
         },
         {
             title: "Weaknesses",
             subtitle: "Areas that need improvement",
             icon: FiX,
             iconBg: "bg-red-100",
             iconColor: "text-red-600",
             // Your schema may use singular "weakness".
             items: formatItems(resume?.weaknesses ?? resume?.weakness),
             bullet: "bg-red-500",
             empty: "No weaknesses were returned."
         },
         {
             title: "Missing Skills",
             subtitle: "Skills worth adding to your profile",
             icon: FiTarget,
             iconBg: "bg-amber-100",
             iconColor: "text-amber-600",
             items: formatItems(resume?.missingSkills),
             bullet: "bg-amber-500",
             empty: "No missing skills were identified."
         },
         {
             title: "Recommendations",
             subtitle: "Your next steps towards improvement",
             icon: FiZap,
             iconBg: "bg-blue-100",
             iconColor: "text-blue-600",
             items: formatItems(resume?.recommendations),
             bullet: "bg-blue-500",
             empty: "No recommendations were returned."
         }
     ];
 
     return (
         <div className="min-h-screen bg-[#fafafa] text-black">
             <Navbar label="Resume Analysis" />
 
             <main className="relative mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
 
                 {/* Background decoration */}
                 <div className="pointer-events-none fixed inset-0 overflow-hidden">
                     <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-green-100/40 blur-[120px]" />
                     <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gray-200/60 blur-[120px]" />
                 </div>
 
                 <div className="relative">
 
                     {/* Header */}
                     <motion.div
                         initial={{ opacity: 0, y: 20 }}
                         animate={{ opacity: 1, y: 0 }}
                         className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
                     >
                         <div>
                             <div className="mb-3 flex items-center gap-2">
                                 <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                 <span className="text-xs font-bold uppercase tracking-[2px] text-gray-400">
                                     AI Analysis Complete
                                 </span>
                             </div>
 
                             <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                                 Resume Analysis
                             </h1>
 
                             <p className="mt-2 text-sm text-gray-500">
                                 Here's what our AI found in your resume.
                             </p>
                         </div>
 
                         <button
                             onClick={() => dispatch(setResume(null))}
                             className="flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-gray-800"
                         >
                             <FiUploadCloud />
                             Re-upload Resume
                         </button>
                     </motion.div>
 
                     {/* Main Score Card */}
                     <motion.section
                         initial={{ opacity: 0, y: 30 }}
                         animate={{ opacity: 1, y: 0 }}
                         transition={{ duration: 0.6 }}
                         className="relative mb-9 overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_20px_70px_-35px_rgba(0,0,0,0.2)] sm:p-10"
                     >
                         <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-gray-100 blur-3xl" />
 
                         <div className="relative flex flex-col items-center gap-8 md:flex-row md:gap-12">
 
                             {/* Score ring */}
                             <div className="flex flex-col items-center gap-3">
                                 <ScoreRing score={score} />
 
                                 <span className="text-xs font-bold uppercase tracking-[2px] text-gray-400">
                                     Overall Score
                                 </span>
                             </div>
 
                             {/* Score information */}
                             <div className="flex-1 text-center md:text-left">
                                 <p className="text-xs font-bold uppercase tracking-[3px] text-gray-400">
                                     RESUME SCORE
                                 </p>
 
                                 <div className="mt-3 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                                     <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                                         {score >= 75
                                             ? "Excellent Work!"
                                             : score >= 50
                                             ? "Good Progress!"
                                             : "Needs Improvement"}
                                     </h2>
 
                                     <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${scoreStatus.color}`}>
                                         <span className={`h-2 w-2 rounded-full ${scoreStatus.dot}`} />
                                         {scoreStatus.label}
                                     </span>
                                 </div>
 
                                 <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500">
                                     {score >= 75
                                         ? "Your resume has a strong foundation. A few refinements could make it even better."
                                         : score >= 50
                                         ? "Your resume has potential. Work on the identified gaps to improve your profile."
                                         : "Your resume needs some attention. Follow the recommendations below to strengthen it."}
                                 </p>
 
                                 {/* Recommended Role */}
                                 <div className="mt-7 rounded-2xl border border-gray-200 bg-[#fafafa] p-5">
                                     <div className="flex items-center gap-3">
                                         <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-black text-white">
                                             <FiUser size={20} />
                                         </div>
 
                                         <div className="min-w-0">
                                             <p className="text-[10px] font-bold uppercase tracking-[2px] text-gray-400">
                                                 RECOMMENDED ROLE
                                             </p>
 
                                             <h3 className="mt-1 text-lg font-bold">
                                                 {resume?.suggestedRole || "Role not specified"}
                                             </h3>
                                         </div>
                                     </div>
                                 </div>
                             </div>
                         </div>
                     </motion.section>
 
                     {/* Analysis cards heading */}
                     <motion.div
                         initial={{ opacity: 0 }}
                         animate={{ opacity: 1 }}
                         transition={{ delay: 0.3 }}
                         className="mb-6"
                     >
                         <h2 className="text-xl font-black tracking-tight">
                             Detailed Breakdown
                         </h2>
                         <p className="mt-1 text-sm text-gray-400">
                             Four areas to understand and improve your resume.
                         </p>
                     </motion.div>
 
                     {/* Four analysis cards */}
                     <div className="grid gap-5 md:grid-cols-2">
 
                         {analysisSections.map((section, index) => {
                             const Icon = section.icon;
 
                             return (
                                 <motion.section
                                     key={section.title}
                                     initial={{ opacity: 0, y: 35 }}
                                     animate={{ opacity: 1, y: 0 }}
                                     transition={{
                                         duration: 0.5,
                                         delay: 0.15 + index * 0.12
                                     }}
                                     whileHover={{
                                         y: -5,
                                         boxShadow: "0 20px 45px -25px rgba(0,0,0,0.2)"
                                     }}
                                     className="rounded-2xl border border-gray-200 bg-white p-6 transition sm:p-7"
                                 >
                                     {/* Card header */}
                                     <div className="flex items-center gap-4">
                                         <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${section.iconBg} ${section.iconColor}`}>
                                             <Icon size={22} />
                                         </div>
 
                                         <div>
                                             <h3 className="text-lg font-extrabold">
                                                 {section.title}
                                             </h3>
                                             <p className="mt-0.5 text-xs text-gray-400">
                                                 {section.subtitle}
                                             </p>
                                         </div>
                                     </div>
 
                                     <div className="my-5 h-px bg-gray-100" />
 
                                     {/* Card content */}
                                     <div className="space-y-3">
                                         {section.items.length > 0 ? (
                                             section.items.map((item, itemIndex) => (
                                                 <motion.div
                                                     key={`${section.title}-${itemIndex}`}
                                                     initial={{ opacity: 0, x: -12 }}
                                                     animate={{ opacity: 1, x: 0 }}
                                                     transition={{
                                                         delay: 0.35 + index * 0.1 + itemIndex * 0.06
                                                     }}
                                                     className="flex items-start gap-3"
                                                 >
                                                     <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${section.bullet}`} />
 
                                                     <p className="text-sm leading-6 text-gray-600">
                                                         {item}
                                                     </p>
                                                 </motion.div>
                                             ))
                                         ) : (
                                             <p className="py-3 text-sm italic text-gray-400">
                                                 {section.empty}
                                             </p>
                                         )}
                                     </div>
                                 </motion.section>
                             );
                         })}
 
                     </div>
 
                     {/* Footer */}
                     <motion.div
                         initial={{ opacity: 0 }}
                         animate={{ opacity: 1 }}
                         transition={{ delay: 0.8 }}
                         className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row"
                     >
                         <p className="text-xs text-gray-400">
                             AI-powered insights by InterViewPrep
                         </p>
 
                         <button
                             onClick={() => navigate("/dashboard")}
                             className="text-sm font-bold text-gray-600 transition hover:text-black"
                         >
                             Back to Dashboard →
                         </button>
                     </motion.div>
 
                 </div>
             </main>
         </div>
     );
 }
 

    //UPLOAD RESUME

    return (
        <div className="min-h-screen overflow-hidden bg-[#fafafa] text-black">

            <Navbar label="Resume Scorer" />
           

            {/* Background decoration */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-gray-200/50 blur-[120px]" />
                <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-gray-200/60 blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            "radial-gradient(#000 1px, transparent 1px)",
                        backgroundSize: "24px 24px"
                    }}
                />
            </div>

            <main className="relative mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">

                {/* Hero section */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-14 max-w-3xl text-center"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm"
                    >
                        <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                        <span className="text-xs font-semibold tracking-wide text-gray-600">
                            AI POWERED RESUME ANALYSIS
                        </span>
                    </motion.div>

                    <h1 className="text-4xl font-black tracking-tight text-black sm:text-5xl md:text-6xl">
                        Your resume,
                        <br />
                        <span className="bg-gradient-to-r from-gray-500 via-black to-gray-500 bg-clip-text text-transparent">
                            under the spotlight.
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                        Upload your resume and let AI analyze your profile.
                        Discover your ATS score, identify skill gaps, and
                        get actionable recommendations to stand out.
                    </p>
                </motion.section>

                {/* Main content */}
                <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.35fr_0.8fr]">

                    {/* Upload card */}
                    <motion.section
                        initial={{ opacity: 0, x: -35 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_20px_70px_-35px_rgba(0,0,0,0.2)] sm:p-9"
                    >
                        <div className="mb-8 flex items-center justify-between"> 
                    
                            <div>
                                <h2 className="text-xl font-bold tracking-tight">
                                    Upload your resume
                                </h2>
                                <p className="mt-1 text-sm text-gray-400">
                                    Let's see what your resume has to offer.
                                </p>
                            </div>

                            <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-black text-white sm:flex">
                                <FiFileText size={22} />
                            </div>
                        </div>

                        {/* Drop zone */}
                        <motion.div
                            animate={{
                                scale: dragging ? 1.015 : 1,
                                borderColor: dragging ? "#000000" : "#d1d5db"
                            }}
                            onDragOver={(e) => {
                                e.preventDefault();
                                setDragging(true);
                            }}
                            onDragLeave={() => setDragging(false)}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                            className={`group relative flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-7 text-center transition-all duration-300 ${
                                dragging
                                    ? "bg-gray-100"
                                    : "bg-[#fafafa] hover:border-black hover:bg-gray-50"
                            }`}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".pdf,application/pdf"
                                className="hidden"
                                onChange={(e) =>
                                    selectFile(e.target.files?.[0])
                                }
                            />

                            <motion.div
                                animate={{
                                    y: dragging ? -8 : [0, -6, 0]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: dragging ? 0 : Infinity,
                                    ease: "easeInOut"
                                }}
                                className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white shadow-xl shadow-black/15"
                            >
                                <FiUploadCloud size={30} />
                            </motion.div>

                            <h3 className="text-lg font-bold">
                                {dragging
                                    ? "Drop your resume here"
                                    : "Drag & drop your resume"}
                            </h3>

                            <p className="mt-2 text-sm text-gray-400">
                                or click anywhere here to browse files
                            </p>

                            <div className="mt-6 flex items-center gap-2">
                                <span className="rounded-md bg-gray-200 px-3 py-1 text-[11px] font-bold text-gray-600">
                                    PDF ONLY
                                </span>
                                <span className="text-xs text-gray-400">
                                    Maximum file size: 10 MB
                                </span>
                            </div>
                        </motion.div>

                        {/* Selected file */}
                        <AnimatePresence mode="wait">
                            {file && (
                                <motion.div
                                    key={file.name}
                                    initial={{ opacity: 0, y: 12, height: 0 }}
                                    animate={{ opacity: 1, y: 0, height: "auto" }}
                                    exit={{ opacity: 0, y: -10, height: 0 }}
                                    className="mt-5 overflow-hidden"
                                >
                                    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-4">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-black text-white">
                                                <FiFileText size={20} />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-bold">
                                                    {file.name}
                                                </p>
                                                <p className="mt-1 text-xs text-gray-400">
                                                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                                                    {" "}• PDF document
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeFile();
                                            }}
                                            disabled={loading}
                                            className="ml-3 rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                                        >
                                            <FiX size={19} />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Status message */}
                        <AnimatePresence>
                            {message && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className={`mt-5 flex items-start gap-3 rounded-xl p-4 text-sm ${
                                        error
                                            ? "bg-red-50 text-red-600"
                                            : "bg-green-50 text-green-700"
                                    }`}
                                >
                                    {error ? (
                                        <FiX className="mt-0.5 shrink-0" />
                                    ) : (
                                        <FiCheckCircle className="mt-0.5 shrink-0" />
                                    )}
                                    <p>{message}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Analyze button */}
                        <motion.button
                            whileHover={!loading && file ? { scale: 1.015 } : {}}
                            whileTap={!loading && file ? { scale: 0.98 } : {}}
                            disabled={!file || loading}
                            onClick={uploadResume}
                            className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-black px-6 py-4 text-sm font-bold text-white shadow-lg shadow-black/10 transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
                        >
                            {loading ? (
                                <>
                                    <FiLoader className="animate-spin" size={18} />
                                    Analyzing your resume...
                                </>
                            ) : (
                                <>
                                    Analyze My Resume
                                    <FiArrowUpRight size={19} />
                                </>
                            )}
                        </motion.button>

                        <p className="mt-4 text-center text-xs text-gray-400">
                            Your resume is processed securely for analysis.
                        </p>
                    </motion.section>

                    {/* Features panel */}
                    <motion.aside
                        initial={{ opacity: 0, x: 35 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35, duration: 0.6 }}
                        className="flex flex-col gap-5"
                    >
                        <div className="rounded-3xl bg-black p-7 text-white shadow-xl shadow-black/15 sm:p-8">
                            <div className="mb-7 flex items-center justify-between">
                                <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-bold tracking-[2px] text-gray-300">
                                    WHAT YOU GET
                                </span>
                                <FiZap className="text-gray-300" size={20} />
                            </div>

                            <h2 className="text-2xl font-bold leading-tight">
                                More than just
                                <br />
                                a resume score.
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-gray-400">
                                Understand your resume from a recruiter's
                                perspective and make every section count.
                            </p>

                            <div className="mt-8 h-px bg-white/15" />

                            <div className="mt-5 flex items-center justify-between text-xs text-gray-400">
                                <span>Powered by AI</span>
                                <span className="flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-green-400" />
                                    Ready to analyze
                                </span>
                            </div>
                        </div>

                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: 0.45 + index * 0.12
                                    }}
                                    whileHover={{
                                        x: 5,
                                        boxShadow: "0 12px 30px -15px rgba(0,0,0,0.2)"
                                    }}
                                    className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-black">
                                        <Icon size={21} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-bold">
                                            {feature.title}
                                        </h3>
                                        <p className="mt-1 text-xs leading-5 text-gray-400">
                                            {feature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.aside>
                </div>

                {/* Bottom section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mx-auto mt-16 flex max-w-5xl flex-col items-center justify-between gap-4 border-t border-gray-200 pt-7 text-center sm:flex-row sm:text-left"
                >
                    <p className="text-xs text-gray-400">
                        © 2026 InterViewPrep. Built for your next opportunity.
                    </p>

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="text-xs font-bold text-gray-600 transition hover:text-black"
                    >
                        Back to Dashboard →
                    </button>
                </motion.div>

            </main>
        </div>
    );
}

export default Scorer;
