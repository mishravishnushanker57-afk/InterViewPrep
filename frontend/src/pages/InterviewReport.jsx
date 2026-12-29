import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Lightbulb, LoaderCircle, Target, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { getInterview } from "../apis/interview.api";

const ScoreRing = ({ score = 0 }) => {
    const safeScore = Math.max(0, Math.min(100, Number(score) || 0));
    const circumference = 2 * Math.PI * 48;
    const offset = circumference - (safeScore / 100) * circumference;

    return (
        <div className="relative flex h-36 w-36 items-center justify-center">
            <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90">
                <circle cx="56" cy="56" r="48" fill="none" stroke="#e5e5e5" strokeWidth="8" />
                <circle
                    cx="56"
                    cy="56"
                    r="48"
                    fill="none"
                    stroke="#171717"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                />
            </svg>
            <div className="absolute text-center">
                <p className="text-3xl font-black">{safeScore}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">out of 100</p>
            </div>
        </div>
    );
};

const InterviewReport = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [interview, setInterview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        const loadReport = async () => {
            try {
                const result = await getInterview(id);
                if (!active) return;

                if (!result?.success || !result?.interview) {
                    throw new Error("Interview report could not be found.");
                }

                setInterview(result.interview);
            } catch (err) {
                if (active) {
                    setError(err.response?.data?.error || err.message || "Could not load the report.");
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        loadReport();
        return () => { active = false; };
    }, [id]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f7f7f7]">
                <LoaderCircle className="animate-spin text-gray-500" size={22} />
            </div>
        );
    }

    if (error || !interview) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7f7f7] px-5 text-center">
                <p className="font-bold">Report unavailable</p>
                <p className="mt-2 text-sm text-gray-500">{error || "No report data was returned."}</p>
                <button onClick={() => navigate("/dashboard")} className="mt-5 rounded-xl bg-black px-5 py-3 text-sm font-bold text-white">
                    Back to dashboard
                </button>
            </div>
        );
    }

    const questions = interview.questions || [];
    const answeredQuestions = questions.filter((question) => question.userAnswer);
    const averageAnswerScore = answeredQuestions.length
        ? Math.round(answeredQuestions.reduce((total, question) => total + (question.feedback?.score || 0), 0) / answeredQuestions.length)
        : 0;

    const scoreCards = [
        { label: "Questions answered", value: answeredQuestions.length, icon: CheckCircle2 },
        { label: "Average answer score", value: `${averageAnswerScore}/100`, icon: TrendingUp },
        { label: "Interview type", value: interview.type === "technical" ? "Technical" : "HR", icon: Target }
    ];

    return (
        <div className="min-h-screen bg-[#f7f7f7] text-[#171717]">
            <header className="border-b border-gray-200 bg-white">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
                    <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black">
                        <ArrowLeft size={17} />
                        Dashboard
                    </button>
                    <span className="text-xs font-bold tracking-widest text-gray-400">INTERVIEW REPORT</span>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-5 py-9 sm:py-12">
                <motion.section
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl bg-black p-6 text-white sm:p-9"
                >
                    <p className="text-xs font-bold tracking-[0.2em] text-gray-400">INTERVIEW COMPLETED</p>
                    <div className="mt-5 flex flex-col items-center gap-7 sm:flex-row">
                        <ScoreRing score={interview.overallScore} />
                        <div className="text-center sm:text-left">
                            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                                Your performance report
                            </h1>
                            <p className="mt-3 text-sm text-gray-400">
                                {interview.role} · {interview.type === "technical" ? "Technical" : "HR"} interview
                            </p>
                            <p className="mt-4 max-w-xl text-sm leading-6 text-gray-300">
                                {interview.summary || "Your interview has been evaluated. Review the feedback below to identify what went well and what to improve next."}
                            </p>
                        </div>
                    </div>
                </motion.section>

                <section className="mt-5 grid gap-3 sm:grid-cols-3">
                    {scoreCards.map(({ label, value, icon: Icon }) => (
                        <div key={label} className="rounded-2xl border border-gray-200 bg-white p-5">
                            <div className="flex items-center justify-between text-gray-400">
                                <span className="text-xs font-semibold">{label}</span>
                                <Icon size={17} />
                            </div>
                            <p className="mt-3 text-2xl font-black">{value}</p>
                        </div>
                    ))}
                </section>

                <section className="mt-8 grid gap-5 md:grid-cols-2">
                    <div className="rounded-2xl border border-gray-200 bg-white p-6">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={18} />
                            <h2 className="font-extrabold">Strengths</h2>
                        </div>
                        {interview.strengths?.length ? (
                            <ul className="mt-4 space-y-3">
                                {interview.strengths.map((item, index) => (
                                    <li key={index} className="flex gap-2 text-sm leading-6 text-gray-600">
                                        <span className="mt-0.5 text-green-600">✓</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        ) : <p className="mt-4 text-sm text-gray-500">No strengths were provided.</p>}
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-6">
                        <div className="flex items-center gap-2">
                            <Target size={18} />
                            <h2 className="font-extrabold">Areas to improve</h2>
                        </div>
                        {interview.weaknesses?.length ? (
                            <ul className="mt-4 space-y-3">
                                {interview.weaknesses.map((item, index) => (
                                    <li key={index} className="flex gap-2 text-sm leading-6 text-gray-600">
                                        <span className="mt-0.5 text-orange-500">•</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        ) : <p className="mt-4 text-sm text-gray-500">No improvement areas were provided.</p>}
                    </div>
                </section>

                <section className="mt-5 rounded-2xl border border-gray-200 bg-white p-6">
                    <div className="flex items-center gap-2">
                        <Lightbulb size={18} />
                        <h2 className="font-extrabold">Recommendations</h2>
                    </div>
                    {interview.recommendations?.length ? (
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {interview.recommendations.map((item, index) => (
                                <li key={index} className="rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    ) : <p className="mt-4 text-sm text-gray-500">No recommendations were provided.</p>}
                </section>

                <section className="mt-8">
                    <div className="mb-4">
                        <p className="text-[11px] font-bold tracking-[0.18em] text-gray-400">ANSWER BREAKDOWN</p>
                        <h2 className="mt-1 text-xl font-black">Question-wise feedback</h2>
                    </div>

                    <div className="space-y-3">
                        {questions.map((question, index) => (
                            <details key={index} className="group rounded-2xl border border-gray-200 bg-white p-5">
                                <summary className="flex cursor-pointer list-none items-center gap-4">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-xs font-black">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-bold">{question.topic || question.questionType || "Question"}</span>
                                        <span className="mt-1 block truncate text-xs text-gray-500">{question.question}</span>
                                    </span>
                                    <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-extrabold">
                                        {question.feedback?.score ?? 0}/100
                                    </span>
                                </summary>

                                <div className="mt-5 border-t border-gray-100 pt-5">
                                    <p className="text-xs font-bold text-gray-400">YOUR ANSWER</p>
                                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                                        {question.userAnswer || "No answer recorded."}
                                    </p>

                                    <p className="mt-5 text-xs font-bold text-gray-400">AI FEEDBACK</p>
                                    <p className="mt-2 text-sm leading-6 text-gray-600">
                                        {question.feedback?.feedback || "No detailed feedback available."}
                                    </p>

                                    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                                        {["correctness", "clarity", "relevance", "communication"].map((metric) => (
                                            <div key={metric} className="rounded-xl bg-gray-50 p-3">
                                                <p className="text-[10px] capitalize text-gray-400">{metric}</p>
                                                <p className="mt-1 text-sm font-extrabold">{question.feedback?.[metric] ?? 0}/100</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </details>
                        ))}
                    </div>
                </section>

                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                    <button onClick={() => navigate("/interview")} className="rounded-xl bg-black px-6 py-3.5 text-sm font-bold text-white hover:bg-gray-800">
                        Practice again
                    </button>
                    <button onClick={() => navigate("/dashboard")} className="rounded-xl border border-gray-300 bg-white px-6 py-3.5 text-sm font-bold hover:bg-gray-50">
                        Back to dashboard
                    </button>
                </div>
            </main>
        </div>
    );
};

export default InterviewReport;
