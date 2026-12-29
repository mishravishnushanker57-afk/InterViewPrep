import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Camera, CameraOff, CheckCircle2, Clock3, Code2, LoaderCircle, Mic, MicOff, Send, Sparkles, Video } from "lucide-react";
import { motion } from "framer-motion";
import { getInterview, submitInterviewAnswer } from "../apis/interview.api";

const formatTime = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
const starterCode = {
  "C++": "class Solution {\npublic:\n    // Write your solution here\n};",
  Java: "class Solution {\n    public void solve() {\n        // Write your solution here\n    }\n}",
  Python: "class Solution:\n    def solve(self):\n        # Write your solution here\n        pass",
  JavaScript: "function solve() {\n    // Write your solution here\n}"
};

export default function InterviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recognitionRef = useRef(null);
  const [interview, setInterview] = useState(null);
  const [answer, setAnswer] = useState("");
  const [code, setCode] = useState(starterCode["C++"]);
  const [language, setLanguage] = useState("C++");
  const [mode, setMode] = useState("answer");
  const [elapsed, setElapsed] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const result = await getInterview(id);
        if (!active) return;
        if (!result?.success || !result?.interview) throw new Error("Interview could not be found.");
        if (result.interview.status === "completed") {
          navigate(`/interview/${id}/report`, { replace: true });
          return;
        }
        setInterview(result.interview);
      } catch (err) {
        if (active) setError(err.response?.data?.error || err.message || "Could not load this interview.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [id, navigate]);

  useEffect(() => {
    if (!interview || interview.status !== "in-progress") return undefined;
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [interview]);

  useEffect(() => {
    if (videoRef.current && streamRef.current) videoRef.current.srcObject = streamRef.current;
  }, [cameraOn]);

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    recognitionRef.current?.stop();
  }, []);

  const currentQuestion = useMemo(
    () => interview?.questions?.[interview.currentQuestion] || null,
    [interview]
  );
  const technical = interview?.type === "technical";
  const progress = Math.min(100, Math.round(((Number(interview?.mainQuestionIndex || 0) + 1) / 6) * 100));

  const toggleCamera = async () => {
    setCameraError("");
    if (cameraOn) {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      setCameraOn(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      setCameraOn(true);
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch {
      setCameraError("Camera permission was blocked or no camera was found.");
    }
  };

  const toggleDictation = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Speech-to-text is not supported in this browser. Please type your answer.");
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      let text = "";
      for (let i = event.resultIndex; i < event.results.length; i++) text += event.results[i][0].transcript;
      if (text) setAnswer((old) => old ? `${old} ${text}` : text);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const submit = async (event) => {
    event.preventDefault();
    const value = mode === "code" ? `[Code submission: ${language}]\n${code.trim()}` : answer.trim();
    if (!value.trim() || submitting || !currentQuestion) return;
    setError("");
    setSubmitting(true);
    try {
      const result = await submitInterviewAnswer({ interviewId: id, answer: value });
      if (!result?.success) throw new Error(result?.error || "Your response could not be submitted.");
      if (result.completed) {
        navigate(`/interview/${id}/report`, { replace: true });
        return;
      }
      setInterview((old) => {
        const questions = [...old.questions];
        questions[old.currentQuestion] = { ...questions[old.currentQuestion], userAnswer: value, feedback: result.feedback };
        questions.push({ question: result.nextQuestion, topic: result.currentTopic, questionType: result.questionType, difficulty: result.difficulty, userAnswer: "", feedback: null });
        return { ...old, questions, currentQuestion: result.currentQuestion, currentTopic: result.currentTopic, mainQuestionIndex: result.mainQuestionIndex, followUpCount: result.followUpCount, status: result.status };
      });
      setFeedback(result.feedback);
      setAnswer("");
      setCode(starterCode[language]);
      setMode("answer");
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-[#08090c] text-white"><LoaderCircle className="mr-3 animate-spin" size={20} />Loading interview...</div>;
  if (!interview) return <div className="flex min-h-screen flex-col items-center justify-center bg-[#08090c] px-5 text-center text-white"><p className="font-bold">We couldn't open this interview.</p><p className="mt-2 text-sm text-gray-400">{error}</p><button onClick={() => navigate("/dashboard")} className="mt-5 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black">Back to dashboard</button></div>;
  if (!currentQuestion) return null;

  return (
    <div className="min-h-screen bg-[#08090c] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b0d12]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"><ArrowLeft size={16} /> Exit interview</button>
          <div className="hidden items-center gap-2 text-[10px] font-bold tracking-[.2em] text-gray-300 sm:flex"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> LIVE INTERVIEW</div>
          <div className="flex items-center gap-3"><span className="hidden text-xs text-gray-500 sm:block">{interview.role}</span><span className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs"><Clock3 size={14} />{formatTime(elapsed)}</span></div>
        </div>
        <div className="h-0.5 bg-white/5"><div className="h-full bg-indigo-400 transition-all" style={{ width: `${progress}%` }} /></div>
      </header>

      <main className="mx-auto grid max-w-[1500px] gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(300px,.78fr)_minmax(0,1.22fr)]">
        <section className="flex min-h-[620px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10131a]">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div><p className="text-sm font-semibold">AI Interviewer</p><p className="mt-1 text-xs text-gray-500">Your interviewer is ready</p></div><span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-emerald-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Connected</span></div>
          <div className="relative flex min-h-[350px] flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_#25213e_0%,_#111522_48%,_#0d1017_100%)]">
            <div className="absolute h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
            <motion.div animate={{ scale: [1, 1.035, 1], boxShadow: ["0 0 35px rgba(129,140,248,.12)", "0 0 65px rgba(129,140,248,.28)", "0 0 35px rgba(129,140,248,.12)"] }} transition={{ duration: 3.2, repeat: Infinity }} className="relative flex h-44 w-44 items-center justify-center rounded-full border border-indigo-200/20 bg-gradient-to-br from-indigo-300 via-indigo-600 to-violet-950"><div className="absolute inset-4 rounded-full border border-white/15" /><Sparkles size={58} strokeWidth={1.1} /></motion.div>
            <div className="absolute bottom-6 text-center"><p className="text-sm font-semibold">InterViewPrep AI</p><p className="mt-1 text-xs text-indigo-200/60">Listening and evaluating your responses</p></div>
            <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[10px] text-gray-300">AI INTERVIEWER</span>
          </div>
          <div className="border-t border-white/10 p-4">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#080a0f]">{cameraOn ? <video ref={videoRef} autoPlay muted playsInline className="h-40 w-full object-cover" /> : <div className="flex h-40 flex-col items-center justify-center gap-2 text-gray-500"><Video size={25} /><span className="text-xs">Camera is off</span></div>}<span className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 text-[10px]">YOU</span></div>
            {cameraError && <p className="mt-2 text-xs text-rose-400">{cameraError}</p>}
            <div className="mt-3 flex justify-center gap-3">
              <button type="button" onClick={toggleCamera} className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold ${cameraOn ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" : "border-white/10 bg-white/5 text-gray-300"}`}>{cameraOn ? <Camera size={15} /> : <CameraOff size={15} />}{cameraOn ? "Camera on" : "Turn on camera"}</button>
              <button type="button" onClick={toggleDictation} className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold ${listening ? "border-rose-400/30 bg-rose-400/10 text-rose-300" : "border-white/10 bg-white/5 text-gray-300"}`}>{listening ? <MicOff size={15} /> : <Mic size={15} />}{listening ? "Stop dictation" : "Use mic"}</button>
            </div>
            <p className="mt-3 text-center text-[10px] text-gray-600">Camera preview is local. Mic uses browser speech-to-text dictation.</p>
          </div>
        </section>

        <section className="flex min-h-[620px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10131a]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-indigo-300">{technical ? "Technical interview" : "HR interview"}</p><h1 className="mt-1 text-lg font-bold">{interview.role}</h1></div><div className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-400">Topic {Math.min((interview.mainQuestionIndex || 0) + 1, 6)} of 6 · {currentQuestion.difficulty || "medium"}</div></div>
          <div className="border-b border-white/10 px-5 py-5 sm:px-7"><div className="mb-3 flex items-center gap-2 text-xs font-semibold text-gray-500"><Sparkles size={14} className="text-indigo-300" /> QUESTION {interview.currentQuestion + 1}</div><h2 className="whitespace-pre-wrap text-lg font-semibold leading-8 sm:text-xl">{currentQuestion.question}</h2><p className="mt-3 text-xs text-gray-500">{currentQuestion.topic || "Interview question"} · Take a moment to think through your response.</p></div>
          {feedback && <div className="mx-5 mt-4 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4 sm:mx-7"><div className="flex items-center gap-2 text-xs font-bold text-emerald-300"><CheckCircle2 size={15} /> Previous answer evaluated <span className="ml-auto">{feedback.score ?? 0}/100</span></div><p className="mt-2 text-xs leading-5 text-gray-300">{feedback.feedback}</p></div>}
          <div className="flex gap-2 px-5 pt-5 sm:px-7">
            <button type="button" onClick={() => setMode("answer")} className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold ${mode === "answer" ? "bg-white text-black" : "bg-white/5 text-gray-400"}`}><Mic size={14} /> Answer</button>
            {technical && <button type="button" onClick={() => setMode("code")} className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold ${mode === "code" ? "bg-white text-black" : "bg-white/5 text-gray-400"}`}><Code2 size={14} /> Write code</button>}
          </div>
          <form onSubmit={submit} className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-7">
            {mode === "answer" ? <><label htmlFor="interview-answer" className="mb-2 text-xs font-semibold text-gray-400">YOUR RESPONSE</label><textarea id="interview-answer" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Explain your thinking here. You can also dictate using the microphone..." rows={10} maxLength={10000} className="min-h-[230px] w-full flex-1 resize-y rounded-xl border border-white/10 bg-[#090c12] p-4 text-sm leading-7 text-gray-200 outline-none placeholder:text-gray-600 focus:border-indigo-400/50" /><div className="mt-2 flex justify-between text-[10px] text-gray-600"><span>Structure your answer and explain your reasoning.</span><span>{answer.length}/10000</span></div></> : <><div className="mb-3 flex items-center justify-between"><label htmlFor="code-editor" className="text-xs font-semibold text-gray-400">CODE EDITOR</label><select value={language} onChange={(e) => { setLanguage(e.target.value); setCode(starterCode[e.target.value]); }} className="rounded-lg border border-white/10 bg-[#090c12] px-3 py-2 text-xs text-gray-200"><option>C++</option><option>Java</option><option>Python</option><option>JavaScript</option></select></div><textarea id="code-editor" spellCheck="false" value={code} onChange={(e) => setCode(e.target.value)} className="min-h-[300px] w-full flex-1 resize-y rounded-xl border border-white/10 bg-[#090c12] p-4 font-mono text-[13px] leading-6 text-emerald-100 outline-none focus:border-indigo-400/50" /><p className="mt-3 rounded-lg border border-amber-300/15 bg-amber-300/5 px-3 py-2.5 text-[11px] leading-5 text-amber-200/80">Code drafting is available. Run Code, visible/hidden test cases and automated execution require the coding backend and secure sandbox, which are not present yet.</p></>}
            {error && <p role="alert" className="mt-3 rounded-lg border border-rose-400/20 bg-rose-400/5 px-3 py-2 text-xs text-rose-300">{error}</p>}
            <div className="mt-5 flex flex-col-reverse items-center justify-between gap-3 border-t border-white/10 pt-4 sm:flex-row"><p className="text-[10px] text-gray-600">Your response is sent to the interviewer for evaluation.</p><button type="submit" disabled={submitting || (mode === "answer" ? !answer.trim() : !code.trim())} className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-xs font-bold text-white hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto">{submitting ? <><LoaderCircle size={15} className="animate-spin" /> Evaluating...</> : <>Submit {mode === "code" ? "code" : "answer"} <Send size={14} /></>}</button></div>
          </form>
          <div className="flex justify-between border-t border-white/10 bg-black/10 px-5 py-3 text-[10px] text-gray-600 sm:px-7"><span>Progress · {progress}%</span><span>{interview.questions.length} questions generated so far</span></div>
        </section>
      </main>
    </div>
  );
}
