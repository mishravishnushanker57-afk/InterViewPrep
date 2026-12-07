import React, { useState } from 'react'
import { motion } from "motion/react"
import LoginModel from '../components/LoginModel';

function Home({setUser}) {
  const [showLogin, setShowLogin]=useState(false)


  return (
    <div className='min-h-screen bg-white text-[#0A0A0A] font-sans overflow-x-hidden'>
      {/* Navbar */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className='fixed top-0 left-0 right-0 z-50 h-[56px] flex items-center justify-between px-6 bg-white/75 backdrop-blur-xl border-b border-black/10'
      >
        {/* Brand Logo & Icon */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className='flex items-center gap-2.5 cursor-pointer select-none'
        >
          <div className='w-8 h-8 rounded-lg bg-[#0A0A0A] text-white flex items-center justify-center shadow-sm'>
            {/* Sparkles / AI Icon */}
            <svg
              className='w-4 h-4'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z' />
            </svg>
          </div>
          <span className='font-bold text-[20px] tracking-tight '>
            InterViewPrep
          </span>
        </motion.div>

        {/* Login Button with Icon & Motion */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onClick={() =>setShowLogin(true)}
          className='group flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full bg-[#0A0A0A] text-white shadow-sm hover:bg-neutral-800 transition-colors cursor-pointer'
        >
          <span>Login</span>
          {/* Arrow Right Icon that slides slightly on hover */}
          <svg
            className='w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2.2'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <path d='M5 12h14' />
            <path d='m12 5 7 7-7 7' />
          </svg>
        </motion.button>
      </motion.nav>


    
   {/* MAIN AREA */}
      <section className='relative pt-20 pb-14 overflow-hidden bg-[#F8F9FA]'>
      </section>
        {showLogin && <LoginModel onClose={()=>setShowLogin(false)} setUser= { setUser } />}
        
{/* MAIN AREA */}
<section className="relative min-h-screen pt-28 pb-20 overflow-hidden bg-[#F8F9FA]">

  {/* Background Effects */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute w-[500px] h-[500px] bg-gray-200/50 rounded-full blur-[120px] -top-40 left-1/2 -translate-x-1/2" />
    <div className="absolute w-[350px] h-[350px] bg-blue-100/30 rounded-full blur-[100px] bottom-0 right-0" />
  </div>

  {/* HERO CONTENT */}
  <div className="relative z-10 max-w-6xl mx-auto px-5 flex flex-col items-center text-center">

    {/* Badge */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
      className="px-4 py-2 rounded-full border border-black/10 bg-white/70 shadow-sm text-sm font-medium text-neutral-700 mb-7 cursor-default"
    >
      ✨ Multi-Agent Interview Platform
    </motion.div>

    {/* Heading */}
    <motion.h1
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.08] max-w-4xl"
    >
      Job Interviews
      <br />

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="text-neutral-400"
      >
        Don't Have to Suck
      </motion.span>

      <br />
      Anymore!
    </motion.h1>

    {/* Description */}
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.9 }}
      className="mt-7 text-base md:text-lg text-neutral-500 max-w-xl leading-relaxed"
    >
      Your personal AI-powered career companion.
      Practice real-world interviews, build professional resumes,
      and prepare smarter with intelligent AI agents.
    </motion.p>

    {/* CTA */}
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 1.1 }}
      whileHover={{
        scale: 1.06,
        boxShadow: "0px 15px 35px rgba(0,0,0,0.2)"
      }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setShowLogin(true)}
      className="mt-9 group flex items-center gap-3 px-7 py-4 rounded-xl bg-[#171717] text-white font-semibold shadow-xl hover:bg-neutral-800 transition-colors cursor-pointer"
    >
      Get Started For Free

      <motion.span
        className="text-xl"
        whileHover={{ x: 5 }}
      >
        →
      </motion.span>
    </motion.button>

    {/* Dashboard Preview */}
    <motion.div
      initial={{ opacity: 0, y: 90, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 1,
        delay: 1.3,
        ease: "easeOut"
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3 }
      }}
      className="relative mt-14 w-full max-w-5xl"
    >

      {/* Dashboard Window */}
      <div className="relative bg-white rounded-2xl border border-black/10 shadow-[0_25px_80px_rgba(0,0,0,0.10)] overflow-hidden text-left">

        <div className="flex min-h-[440px]">

          {/* Sidebar */}
          <div className="hidden sm:flex w-44 md:w-52 border-r border-neutral-100 p-3 flex-col shrink-0">

            <div className="flex items-center gap-2 mb-7 px-1">
              <div className="w-7 h-7 rounded-lg bg-black text-white flex items-center justify-center">
                ✦
              </div>
              <span className="font-bold text-sm">InterViewPrep</span>
            </div>

            <div className="bg-black text-white rounded-lg px-3 py-3 text-xs font-semibold mb-6 shadow-md">
              + Create Interview
            </div>

            <p className="text-[9px] text-neutral-400 font-bold mb-3 tracking-wider">
              AI AGENTS
            </p>

            {[
              ["▤", "Resume Builder"],
              ["◈", "Roadmap Builder"],
              ["☆", "Resume Scorer"],
              ["◎", "Interview Practice"]
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{
                  x: 5,
                  backgroundColor: "#f5f5f5"
                }}
                className="flex items-center gap-3 p-2 rounded-lg text-[11px] text-neutral-500 cursor-pointer mb-1"
              >
                <span>{item[0]}</span>
                {item[1]}
              </motion.div>
            ))}
          </div>

          {/* Dashboard Main */}
          <div className="flex-1 p-4 md:p-6 min-w-0">

            <p className="text-[10px] text-neutral-400">Overview</p>

            <h2 className="text-lg font-bold mt-1">
              Hello, Candidate 👋
            </h2>

            <div className="h-px bg-neutral-100 my-5" />

            {/* Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">

              {[
                ["TOTAL INTERVIEWS", "21", "Interviews Created"],
                ["QUESTIONS SOLVED", "126", "Across All Interviews"],
                ["COMPLETED", "15", "Interviews Finished"],
                ["AVERAGE SCORE", "83/100", "Performance"]
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.7 + i * 0.15 }}
                  whileHover={{
                    y: -7,
                    scale: 1.03
                  }}
                  className="bg-[#191919] text-white rounded-xl p-3 md:p-4 shadow-lg cursor-default"
                >
                  <p className="text-[8px] md:text-[9px] text-neutral-400 font-semibold">
                    {item[0]}
                  </p>

                  <h3 className="text-xl md:text-2xl font-bold mt-2">
                    {item[1]}
                  </h3>

                  <p className="text-[8px] text-neutral-500 mt-2">
                    {item[2]}
                  </p>
                </motion.div>
              ))}

            </div>

            
{/* Performance Section */}
<div className="mt-6">

  <p className="text-[9px] text-neutral-400 font-bold tracking-wider">
    PERFORMANCE
  </p>

  <h3 className="font-bold text-sm mt-1">
    Interview Analytics
  </h3>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">

    {/* TECHNICAL INTERVIEW */}
    <motion.div
      whileHover={{ y: -5, scale: 1.015 }}
      className="bg-[#191919] rounded-xl p-4 cursor-pointer shadow-lg"
    >

      <p className="text-center text-[10px] text-neutral-400 mb-2">
        SKILL ANALYSIS
      </p>

      <svg viewBox="0 0 320 250" className="w-full">

        {/* Grid */}
        {[30, 55, 80].map((r) => (
          <polygon
            key={r}
            points={`
              160,${115-r}
              ${160+r*0.95},${115-r*0.3}
              ${160+r*0.6},${115+r*0.8}
              ${160-r*0.6},${115+r*0.8}
              ${160-r*0.95},${115-r*0.3}
            `}
            fill="none"
            stroke="#454545"
            strokeWidth="1"
          />
        ))}

        {/* Axis lines */}
        {[
          [160,35],
          [236,91],
          [207,179],
          [113,179],
          [84,91]
        ].map((p, i) => (
          <line
            key={i}
            x1="160"
            y1="115"
            x2={p[0]}
            y2={p[1]}
            stroke="#555"
            strokeWidth="1"
          />
        ))}

        {/* Technical data shape */}
        <motion.polygon
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{ transformOrigin: "160px 115px" }}
          points="
            160,45
            224,95
            198,166
            120,174
            91,96
          "
          fill="rgba(255,255,255,0.19)"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {[
          [160,45],
          [224,95],
          [198,166],
          [120,174],
          [91,96]
        ].map((p, i) => (
          <circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r="3"
            fill="white"
          />
        ))}

        {/* Labels */}
        <g fill="#A3A3A3" fontSize="9" textAnchor="middle">
          <text x="160" y="17">Programming</text>
          <text x="265" y="91">Development</text>
          <text x="228" y="195">DevOps</text>
          <text x="91" y="195">Database</text>
          <text x="53" y="91">System Design</text>
        </g>

      </svg>

      <div className="border-t border-neutral-700 mt-2 pt-3 text-center">
        <h4 className="text-white text-sm font-bold">
          Technical Interview
        </h4>
        <p className="text-neutral-500 text-[9px] mt-1">
          Programming • Development • DevOps • Database
        </p>
      </div>

    </motion.div>


    {/* HR INTERVIEW */}
    <motion.div
      whileHover={{ y: -5, scale: 1.015 }}
      className="bg-[#191919] rounded-xl p-4 cursor-pointer shadow-lg"
    >

      <p className="text-center text-[10px] text-neutral-400 mb-2">
        PERSONALITY ANALYSIS
      </p>

      <svg viewBox="0 0 320 250" className="w-full">

        {/* Oval grid */}
        {[0.35, 0.65, 1].map((scale, i) => (
          <ellipse
            key={i}
            cx="160"
            cy="115"
            rx={75 * scale}
            ry={83 * scale}
            fill="none"
            stroke="#454545"
            strokeWidth="1"
          />
        ))}

        {/* Axis lines */}
        {[
          [160,32],
          [235,89],
          [207,183],
          [113,183],
          [85,89]
        ].map((p, i) => (
          <line
            key={i}
            x1="160"
            y1="115"
            x2={p[0]}
            y2={p[1]}
            stroke="#555"
            strokeWidth="1"
          />
        ))}

        {/* HR data shape */}
        <motion.polygon
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          style={{ transformOrigin: "160px 115px" }}
          points="
            160,40
            232,92
            190,177
            126,165
            85,95
          "
          fill="rgba(255,255,255,0.19)"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {[
          [160,40],
          [232,92],
          [190,177],
          [126,165],
          [85,95]
        ].map((p, i) => (
          <circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r="3"
            fill="white"
          />
        ))}

        {/* Labels */}
        <g fill="#A3A3A3" fontSize="9" textAnchor="middle">
          <text x="160" y="17">Communication</text>
          <text x="267" y="91">Proficiency</text>
          <text x="222" y="198">Behaviour</text>
          <text x="98" y="198">Confidence</text>
          <text x="51" y="91">Teamwork</text>
        </g>

      </svg>

      <div className="border-t border-neutral-700 mt-2 pt-3 text-center">
        <h4 className="text-white text-sm font-bold">
          HR Interview
        </h4>
        <p className="text-neutral-500 text-[9px] mt-1">
          Communication • Behaviour • Confidence • Teamwork
        </p>
      </div>

    </motion.div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Floating AI Badge */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -right-3 md:-right-12 top-12 bg-white border border-neutral-200 rounded-xl shadow-xl p-3 hidden sm:block"
      >
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-black text-white flex items-center justify-center">
            ✦
          </div>

          <div>
            <p className="text-xs font-bold">AI Interviewer</p>
            <p className="text-[9px] text-green-600">● Active Now</p>
          </div>
        </div>
      </motion.div>

      {/* Floating Score Badge */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -left-3 md:-left-12 bottom-16 bg-white border border-neutral-200 rounded-xl shadow-xl p-4 hidden sm:block"
      >
        <p className="text-[10px] text-neutral-400 font-semibold">
          YOUR INTERVIEW SCORE
        </p>

        <div className="flex items-center gap-2 mt-1">
          <span className="text-2xl font-extrabold">92</span>
          <span className="text-xs text-green-600 font-bold">↑ 12%</span>
        </div>
      </motion.div>

    </motion.div>

  </div>
</section>    
  {/* AGENTS */}
  {/* AI Agents Section */}
<section className="relative overflow-hidden bg-white text-black px-6 md:px-12 lg:px-20 py-24">

  {/* Background decoration */}
  <div className="absolute top-20 right-0 w-72 h-72 bg-gray-200/50 blur-[100px] rounded-full pointer-events-none" />

  <div className="relative max-w-7xl mx-auto">

    {/* Section Heading */}
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="text-center mb-16"
    >
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 text-xs font-semibold tracking-widest uppercase mb-6">
        <span className="w-2 h-2 bg-black rounded-full animate-pulse" />
        AI Powered Agents
      </span>

      <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
        Specialized Agents for
        <br />
        <span className="text-gray-400">
          Every Interview Stage.
        </span>
      </h2>

      <p className="max-w-2xl mx-auto mt-7 text-gray-500 text-base md:text-lg leading-relaxed">
        InterViewPrep brings intelligent AI agents together to simplify
        your entire career preparation journey. From building a powerful
        resume to mastering interviews, every step is designed to move
        you closer to your dream opportunity.
      </p>
    </motion.div>


    {/* Dream Job Banner */}
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative overflow-hidden bg-black text-white rounded-3xl p-9 md:p-14 mb-20"
    >
      <div className="absolute -right-20 -top-28 w-80 h-80 border border-white/10 rounded-full" />
      <div className="absolute -right-8 -top-16 w-60 h-60 border border-white/10 rounded-full" />

      <div className="relative z-10 max-w-2xl">
        <p className="text-gray-400 text-sm uppercase tracking-[0.25em] mb-5">
          Your next chapter starts here
        </p>

        <h3 className="text-4xl md:text-5xl font-bold leading-tight">
          Don't just prepare.
          <br />
          <span className="text-gray-400">
            Get your dream job.
          </span>
        </h3>

        <p className="text-gray-400 mt-6 leading-relaxed max-w-xl">
          Practice with AI, discover your strengths, improve your skills,
          and walk into every interview with confidence. Your career
          deserves more than guesswork.
        </p>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="mt-8 px-7 py-3.5 bg-white text-black rounded-full font-semibold text-sm hover:bg-gray-200 transition-all duration-300 hover:scale-105"
        >
          Start Your Journey <span className="ml-2">↗</span>
        </button>
      </div>
    </motion.div>


    {/* Agent Cards Heading */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-10"
    >
      <p className="text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold mb-3">
        Meet Your AI Team
      </p>

      <h3 className="text-3xl md:text-4xl font-bold tracking-tight">
        Four agents. One career goal.
      </h3>

      <p className="text-gray-500 mt-3 max-w-xl">
        Each agent focuses on a different part of your preparation,
        working together to help you become interview-ready.
      </p>
    </motion.div>


    {/* Four Agent Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

      {[
        {
          icon: "🧭",
          number: "01",
          title: "Roadmap Agent",
          description:
            "Get a personalized learning roadmap based on your target role, current skills, and career goals. Know exactly what to learn next.",
          tag: "Plan your path"
        },
        {
          icon: "📄",
          number: "02",
          title: "Resume Agent",
          description:
            "Create professional, ATS-friendly resumes with AI assistance. Highlight your projects, skills, and achievements effectively.",
          tag: "Build your profile"
        },
        {
          icon: "🎙️",
          number: "03",
          title: "Interview Agent",
          description:
            "Experience realistic AI-powered interviews with role-specific questions, adaptive conversations, and a virtual interviewer.",
          tag: "Practice smarter"
        },
        {
          icon: "📊",
          number: "04",
          title: "Feedback Agent",
          description:
            "Understand your performance through detailed feedback on communication, technical knowledge, confidence, and problem-solving.",
          tag: "Improve continuously"
        }
      ].map((agent, index) => (
        <motion.div
          key={agent.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.55,
            delay: index * 0.12
          }}
          whileHover={{ y: -9 }}
          className="group relative bg-[#f8f8f8] border border-gray-200 rounded-2xl p-7 hover:bg-black hover:text-white hover:border-black transition-colors duration-300"
        >
          <div className="flex justify-between items-start mb-10">
            <div className="w-14 h-14 rounded-xl bg-black text-white flex items-center justify-center text-2xl group-hover:bg-white group-hover:text-black transition-colors duration-300">
              {agent.icon}
            </div>

            <span className="text-xs text-gray-400 font-semibold tracking-widest">
              {agent.number}
            </span>
          </div>

          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mb-3">
            {agent.tag}
          </p>

          <h4 className="text-xl font-bold mb-4">
            {agent.title}
          </h4>

          <p className="text-sm text-gray-500 leading-7 group-hover:text-gray-300 transition-colors duration-300">
            {agent.description}
          </p>

          <div className="mt-8 pt-5 border-t border-gray-200 group-hover:border-gray-700 flex justify-between items-center">
            <span className="text-xs text-gray-400">
              AI Powered
            </span>

            <span className="text-lg group-hover:translate-x-1 transition-transform duration-300">
              ↗
            </span>
          </div>
        </motion.div>
      ))}

    </div>


    {/* Bottom tagline */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mt-24 text-center border-t border-gray-200 pt-10"
    >
      <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
        Your potential. <span className="text-gray-400">Our intelligence.</span>
        <br />
        Your next big opportunity.
      </h3>

      <p className="text-gray-400 text-sm mt-5">
        © 2026 InterViewPrep. Prepare better. Perform better.
      </p>
    </motion.div>

  </div>
</section>


    </div>
  )
}

export default Home