import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, LoaderCircle, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { getInterview, submitInterviewAnswer } from "../apis/interview.api";

const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const remainingSeconds = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
};

const InterviewPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [interview, setInterview] = useState(null);
    const [answer, setAnswer] = useState("");
    const [elapsed, setElapsed] = useState(0);
    const [feedback, setFeedback] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        const loadInterview = async () => {
            try {
                const result = await getInterview(id);
                if (!active) return;

                if (!result?.success || !result?.interview) {
                    throw new Error("Interview could not be found.");
                }

                if (result.interview.status === "completed") {
                    navigate(`/interview/${id}/report`, { replace: true });
                    return;
                }

                setInterview(result.interview);
            } catch (err) {
                if (active) {
                    setError(err.response?.data?.error || err.message || "Could not load this interview.");
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        loadInterview();
        return () => { active = false; };
    }, [id, navigate]);

    useEffect(() => {
        if (loading || !interview || interview.status !== "in-progress") return undefined;

        const timer = window.setInterval(() => {
            setElapsed((current) => current + 1);
        }, 1000);

        return () => window.clearInterval(timer);
    }, [loading, interview]);

    const currentQuestion = useMemo(() => {
        if (!interview?.questions?.length) return null;
        return interview.questions[interview.currentQuestion] || null;
    }, [interview]);

    const progress = Math.min(
        100,
        Math.round(((Number(interview?.mainQuestionIndex || 0) + 1) / 6) * 100)
    );

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!answer.trim() || submitting || !currentQuestion) return;

        setError("");
        setSubmitting(true);

        try {
            const submittedAnswer = answer.trim();
            const result = await submitInterviewAnswer({
                interviewId: id,
                answer: submittedAnswer
            });

            if (!result?.success) {
                throw new Error(result?.error || "Your answer could not be submitted.");
            }

            if (result.completed) {
                navigate(`/interview/${id}/report`, { replace: true });
                return;
            }

            setInterview((previous) => {
                const updatedQuestions = [...previous.questions];
                updatedQuestions[previous.currentQuestion] = {
                    ...updatedQuestions[previous.currentQuestion],
                    userAnswer: submittedAnswer,
                    feedback: result.feedback
                };

                updatedQuestions.push({
                    question: result.nextQuestion,
                    topic: result.currentTopic,
                    questionType: result.questionType,
                    difficulty: result.difficulty,
                    userAnswer: "",
                    feedback: null
                });

                return {
                    ...previous,
                    questions: updatedQuestions,
                    currentQuestion: result.currentQuestion,
                    currentTopic: result.currentTopic,
                    mainQuestionIndex: result.mainQuestionIndex,
                    followUpCount: result.followUpCount,
                    status: result.status
                };
            });

            setFeedback(result.feedback);
            setAnswer("");
        } catch (err) {
            setError(
                err.response?.data?.error ||
                err.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f7f7f7]">
                <div className="flex items-center gap-3 text-sm font-semibold text-gray-500">
                    <LoaderCircle className="animate-spin" size={20} />
                    Loading your interview...
                </div>
            </div>
        );
    }

    if (error && !interview) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7f7f7] px-5 text-center">
                <p className="text-lg font-bold">We couldn't open this interview.</p>
                <p className="mt-2 max-w-md text-sm text-gray-500">{error}</p>
                <button onClick={() => navigate("/dashboard")} className="mt-6 rounded-xl bg-black px-5 py-3 text-sm font-bold text-white">
                    Back to dashboard
                </button>
            </div>
        );
    }

    if (!currentQuestion) return null;

    return (
        <div className="min-h-screen bg-[#f7f7f7] text-[#171717]">
            <header className="border-b border-gray-200 bg-white">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black"
                    >
                        <ArrowLeft size={17} />
                        Exit interview
                    </button>

                    <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-gray-500">
                        <Sparkles size={15} />
                        LIVE AI INTERVIEW
                    </div>

                    <div className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2 text-xs font-bold tabular-nums">
                        <Clock3 size={14} />
                        {formatTime(elapsed)}
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-4xl px-5 py-8 sm:py-12">
                <div className="mb-8">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                                {interview.type === "technical" ? "Technical interview" : "HR interview"}
                            </p>
                            <h1 className="mt-1 text-xl font-extrabold sm:text-2xl">{interview.role}</h1>
                        </div>
                        <span className="rounded-full border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-500">
                            {currentQuestion.difficulty || "medium"} difficulty
                        </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                        <motion.div
                            className="h-full rounded-full bg-black"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.4 }}
                        />
                    </div>
                    <p className="mt-2 text-right text-[11px] text-gray-400">
                        Topic {Math.min((interview.mainQuestionIndex || 0) + 1, 6)} of 6
                    </p>
                </div>

                {feedback && (
                    <motion.section
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 rounded-2xl border border-green-200 bg-green-50 p-5"
                    >
                        <div className="flex items-center gap-2 text-sm font-bold text-green-800">
                            <CheckCircle2 size={17} />
                            Answer evaluated
                            <span className="ml-auto rounded-full bg-white px-3 py-1 text-xs font-extrabold">
                                {feedback.score ?? 0}/100
                            </span>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-green-900">
                            {feedback.feedback || "Your answer has been evaluated."}
                        </p>
                        {feedback.improvements?.length > 0 && (
                            <ul className="mt-3 space-y-1 text-xs leading-5 text-green-800">
                                {feedback.improvements.map((item, index) => (
                                    <li key={index}>• {item}</li>
                                ))}
                            </ul>
                        )}
                    </motion.section>
                )}

                <motion.section
                    key={interview.currentQuestion}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_18px_60px_rgba(0,0,0,0.05)] sm:p-9"
                >
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-white">
                            <Sparkles size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-bold">AI Interviewer</p>
                            <p className="text-xs text-gray-400">
                                {currentQuestion.topic || "Getting to know you"}
                            </p>
                        </div>
                    </div>

                    <p className="text-xl font-bold leading-relaxed tracking-tight sm:text-2xl">
                        {currentQuestion.question}
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8">
                        <label htmlFor="interview-answer" className="mb-3 block text-sm font-bold">
                            Your answer
                        </label>
                        <textarea
                            id="interview-answer"
                            value={answer}
                            onChange={(event) => setAnswer(event.target.value)}
                            placeholder="Take a moment to structure your thoughts, then write your answer here..."
                            rows={8}
                            maxLength={10000}
                            className="w-full resize-y rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm leading-7 outline-none transition placeholder:text-gray-400 focus:border-black focus:bg-white"
                            required
                        />

                        <div className="mt-2 flex items-center justify-between text-[11px] text-gray-400">
                            <span>Be clear and explain your reasoning.</span>
                            <span>{answer.length}/10000</span>
                        </div>

                        {error && (
                            <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={!answer.trim() || submitting}
                            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-black px-5 py-4 text-sm font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-48"
                        >
                            {submitting ? (
                                <>
                                    <LoaderCircle size={17} className="animate-spin" />
                                    Evaluating answer...
                                </>
                            ) : (
                                <>
                                    Submit answer
                                    <Send size={16} />
                                </>
                            )}
                        </button>
                    </form>
                </motion.section>

                <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
                    Your answers are saved as you progress.
                    <ArrowRight size={13} />
                </p>
            </main>
        </div>
    );
};

export default InterviewPage;
