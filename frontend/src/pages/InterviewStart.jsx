import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, Code2, FileText, MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { startInterview } from "../apis/interview.api";

const InterviewStart = ({ user }) => {
    const navigate = useNavigate();
    const resume = useSelector((state) => state.resume.resume);

    const [type, setType] = useState("technical");
    const [role, setRole] = useState("Software Engineer");
    const [useResume, setUseResume] = useState(Boolean(resume));
    const [starting, setStarting] = useState(false);
    const [error, setError] = useState("");

    const handleStart = async (event) => {
        event.preventDefault();
        setError("");

        if (!role.trim()) {
            setError("Please enter the role you are preparing for.");
            return;
        }

        if (useResume && !resume) {
            setError("Your resume is not available. Upload it first or continue without it.");
            return;
        }

        try {
            setStarting(true);

            const result = await startInterview({
                type,
                role: role.trim(),
                resume: useResume ? resume : null,
                useResume
            });

            if (!result?.success || !result?.interviewId) {
                throw new Error(result?.error || "Could not start your interview.");
            }

            navigate(`/interview/${result.interviewId}`);
        } catch (err) {
            setError(
                err.response?.data?.error ||
                err.message ||
                "Something went wrong while starting the interview."
            );
        } finally {
            setStarting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f7f7f7] text-[#171717]">
            <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-black"
                >
                    <ArrowLeft size={18} />
                    Dashboard
                </button>

                <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-600">
                    <Sparkles size={15} />
                    AI MOCK INTERVIEW
                </div>
            </header>

            <main className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 pt-5 lg:grid-cols-[1fr_0.85fr] lg:items-center">
                <motion.section
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                >
                    <p className="mb-4 text-xs font-bold tracking-[0.22em] text-gray-400">
                        PRACTICE WITH PURPOSE
                    </p>

                    <h1 className="max-w-xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                        Your next interview starts <span className="text-gray-400">right here.</span>
                    </h1>

                    <p className="mt-5 max-w-lg text-sm leading-7 text-gray-500 sm:text-base">
                        Have a realistic conversation with your AI interviewer. Answer questions,
                        handle follow-ups, and get a detailed performance report at the end.
                    </p>

                    <div className="mt-9 grid max-w-lg gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border border-gray-200 bg-white p-4">
                            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
                                <MessageCircle size={19} />
                            </div>
                            <h3 className="text-sm font-bold">Conversational flow</h3>
                            <p className="mt-1 text-xs leading-5 text-gray-500">
                                Follow-up questions adapt to your answers.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-4">
                            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
                                <FileText size={19} />
                            </div>
                            <h3 className="text-sm font-bold">Detailed feedback</h3>
                            <p className="mt-1 text-xs leading-5 text-gray-500">
                                Review scores, strengths, and areas to improve.
                            </p>
                        </div>
                    </div>
                </motion.section>

                <motion.form
                    onSubmit={handleStart}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_20px_70px_rgba(0,0,0,0.06)] sm:p-8"
                >
                    <div className="mb-7">
                        <p className="text-xs font-bold tracking-widest text-gray-400">SETUP</p>
                        <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Configure your interview</h2>
                        <p className="mt-2 text-sm text-gray-500">
                            A few details help the interviewer prepare.
                        </p>
                    </div>

                    <div>
                        <label className="mb-3 block text-sm font-bold">Interview type</label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setType("technical")}
                                className={`rounded-2xl border p-4 text-left transition ${type === "technical" ? "border-black bg-black text-white shadow-lg" : "border-gray-200 bg-white hover:border-gray-400"}`}
                            >
                                <Code2 size={21} />
                                <p className="mt-3 text-sm font-bold">Technical</p>
                                <p className={`mt-1 text-xs ${type === "technical" ? "text-gray-300" : "text-gray-500"}`}>
                                    Skills and problem solving
                                </p>
                            </button>

                            <button
                                type="button"
                                onClick={() => setType("hr")}
                                className={`rounded-2xl border p-4 text-left transition ${type === "hr" ? "border-black bg-black text-white shadow-lg" : "border-gray-200 bg-white hover:border-gray-400"}`}
                            >
                                <MessageCircle size={21} />
                                <p className="mt-3 text-sm font-bold">HR</p>
                                <p className={`mt-1 text-xs ${type === "hr" ? "text-gray-300" : "text-gray-500"}`}>
                                    Behavioral questions
                                </p>
                            </button>
                        </div>
                    </div>

                    <div className="mt-6">
                        <label htmlFor="target-role" className="mb-2 block text-sm font-bold">
                            Target role
                        </label>
                        <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-black">
                            <BriefcaseBusiness size={18} className="shrink-0 text-gray-400" />
                            <input
                                id="target-role"
                                value={role}
                                onChange={(event) => setRole(event.target.value)}
                                placeholder="e.g. Backend Developer"
                                className="h-12 w-full bg-transparent text-sm outline-none"
                                maxLength={100}
                                required
                            />
                        </div>
                    </div>

                    <div className={`mt-5 rounded-2xl border p-4 ${resume ? "border-gray-200 bg-gray-50" : "border-dashed border-gray-200 bg-gray-50/70"}`}>
                        <label className="flex cursor-pointer items-start gap-3">
                            <input
                                type="checkbox"
                                checked={useResume && Boolean(resume)}
                                disabled={!resume}
                                onChange={(event) => setUseResume(event.target.checked)}
                                className="mt-1 h-4 w-4 accent-black"
                            />
                            <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-2 text-sm font-bold">
                                    Use my uploaded resume
                                    <FileText size={15} className="text-gray-400" />
                                </span>
                                <span className="mt-1 block text-xs leading-5 text-gray-500">
                                    {resume
                                        ? "The interviewer can tailor questions to your skills and projects."
                                        : "No resume found. You can still start a role-based interview."}
                                </span>
                            </span>
                        </label>
                        {!resume && (
                            <button
                                type="button"
                                onClick={() => navigate("/resume")}
                                className="ml-7 mt-3 text-xs font-bold underline underline-offset-4 hover:text-gray-500"
                            >
                                Upload a resume
                            </button>
                        )}
                    </div>

                    {error && (
                        <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={starting}
                        className="mt-7 flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-black px-5 py-3.5 text-sm font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {starting ? "Preparing your interview..." : "Start interview"}
                        {!starting && <ArrowRight size={17} />}
                    </button>

                    <p className="mt-4 text-center text-[11px] text-gray-400">
                        {user?.name ? `Ready when you are, ${user.name.split(" ")[0]}.` : "Your interview progress will be saved automatically."}
                    </p>
                </motion.form>
            </main>
        </div>
    );
};

export default InterviewStart;
