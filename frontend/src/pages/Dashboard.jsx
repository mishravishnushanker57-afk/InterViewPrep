
import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Menu,
  Video,
  Code2,
  CheckCircle2,
  TrendingUp,
  ChevronRight,
  ArrowUpRight,
  Sparkles
} from 'lucide-react'

// Animation variants

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

const Dashboard = ({ user, setUser }) => {

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const navigate = useNavigate()

  const handleLogOut = async () => {
    try {
      // Connect your actual backend logout endpoint here.
      setUser(null)
      navigate('/')
    } catch (error) {
      console.log(error)
    }
  }

  // Temporary dashboard data

  const stats = [
    {
      title: 'TOTAL INTERVIEWS',
      value: '21',
      tag: 'All Time',
      description: 'Interviews Created',
      icon: Video
    },
    {
      title: 'QUESTIONS SOLVED',
      value: '126',
      tag: 'Answered',
      description: 'Across All Interviews',
      icon: Code2
    },
    {
      title: 'COMPLETED',
      value: '15',
      tag: '21 Total',
      description: 'Interviews Finished',
      icon: CheckCircle2
    },
    {
      title: 'AVERAGE SCORE',
      value: '23/100',
      tag: 'Completed Only',
      description: 'Average Performance',
      icon: TrendingUp
    }
  ]

  const recentInterviews = [
    {
      title: 'Technical Interview',
      description: 'DSA · Data Structures and Algorithms',
      score: '78/100',
      icon: Code2
    },
    {
      title: 'HR Interview',
      description: 'Communication · Behavioral Questions',
      score: '85/100',
      icon: Video
    }
  ]

  return (

    <div className="min-h-screen bg-white text-[#111111] font-sans">

      {/* Sidebar */}

      <Sidebar
        user={user}
        onNewInterview={() => navigate('/interview')}
        onLogout={handleLogOut}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Dashboard */}

      <motion.main
        initial={false}
        animate={{
          marginLeft: typeof window !== 'undefined' && window.innerWidth >= 768
            ? sidebarOpen ? 78 : 260
            : 0
        }}
        transition={{
          duration: 0.3,
          ease: 'easeInOut'
        }}
        className="min-h-screen p-5 md:p-8"
      >

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          {/* Header */}

          <motion.header
            variants={itemVariants}
            className="flex items-center gap-4 border-b border-gray-200 pb-7"
          >

            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu size={23} />
            </button>

            <div>
              <p className="text-sm text-gray-400 mb-1">
                Overview
              </p>

              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                Hello, {user?.name?.split(' ')[0] || 'there'} 👋
              </h1>

              <p className="text-gray-400 text-xs mt-2">
                Here's what's happening with your interview preparation.
              </p>
            </div>

          </motion.header>


          {/* Statistics */}

          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-7">

            {stats.map((stat, index) => {

              const Icon = stat.icon

              return (

                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{
                    y: -8,
                    scale: 1.025,
                    boxShadow: '0px 20px 40px rgba(0,0,0,0.18)'
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative overflow-hidden bg-[#191919] text-white rounded-2xl p-5 min-h-[155px] flex flex-col justify-between shadow-lg border border-white/5 cursor-default"
                >

                  {/* Decorative glow */}

                  <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all duration-500" />

                  <div className="relative flex justify-between items-center">

                    <p className="text-gray-400 text-xs font-bold tracking-wide">
                      {stat.title}
                    </p>

                    <Icon
                      size={20}
                      className="text-gray-500 group-hover:text-white transition-colors"
                    />

                  </div>

                  <h2 className="relative text-3xl font-bold tracking-tight">
                    {stat.value}
                  </h2>

                  <div className="relative flex items-center gap-2 flex-wrap">

                    <span className="bg-[#393939] text-gray-200 px-2 py-1 rounded-md text-[10px] font-semibold">
                      {stat.tag}
                    </span>

                    <span className="text-gray-500 text-[11px]">
                      {stat.description}
                    </span>

                  </div>

                </motion.div>

              )
            })}

          </section>


          {/* Performance Section */}

          <section className="mt-9">

            <motion.div
              variants={itemVariants}
              className="mb-5"
            >

              <p className="text-[11px] tracking-[1.5px] text-gray-400 font-semibold">
                PERFORMANCE
              </p>

              <div className="flex justify-between items-end">

                <h2 className="text-xl font-bold mt-1">
                  Interview History
                </h2>

                <span className="text-xs text-gray-400">
                  Overall performance
                </span>

              </div>

            </motion.div>


            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

              {/* Technical Chart */}

              <motion.div
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="bg-[#191919] rounded-2xl p-4 md:p-6 flex flex-col items-center shadow-lg border border-white/5 hover:border-white/20 transition-colors"
              >

                <RadarChart
                  values={[85, 72, 80, 75, 90, 65, 78, 82]}
                />

                <div className="flex items-center gap-2 text-white mt-2">
                  <Code2 size={17} />
                  <h3 className="font-semibold text-sm">
                    Technical Interviews (13)
                  </h3>
                </div>

                <p className="text-xs text-gray-500 mt-2">
                  Problem solving and technical knowledge
                </p>

              </motion.div>


              {/* HR Chart */}

              <motion.div
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="bg-[#191919] rounded-2xl p-4 md:p-6 flex flex-col items-center shadow-lg border border-white/5 hover:border-white/20 transition-colors"
              >

                <RadarChart
                  values={[70, 85, 68, 88, 72, 80, 90, 75]}
                />

                <div className="flex items-center gap-2 text-white mt-2">
                  <Video size={17} />
                  <h3 className="font-semibold text-sm">
                    HR Interviews (8)
                  </h3>
                </div>

                <p className="text-xs text-gray-500 mt-2">
                  Communication and behavioral skills
                </p>

              </motion.div>

            </div>

          </section>


          {/* Recent Interviews */}

          <section className="mt-10 pb-10">

            <motion.div
              variants={itemVariants}
              className="flex justify-between items-center mb-5"
            >

              <div>

                <p className="text-[11px] tracking-widest text-gray-400 font-semibold">
                  YOUR PROGRESS
                </p>

                <h2 className="text-xl font-bold mt-1">
                  Recent Interviews
                </h2>

              </div>

              <motion.button
                whileHover={{ x: 4 }}
                onClick={() => navigate('/interview')}
                className="flex items-center gap-1 text-sm font-semibold"
              >
                View All <ChevronRight size={17} />
              </motion.button>

            </motion.div>


            <div className="space-y-3">

              {recentInterviews.map((item, index) => {

                const Icon = item.icon

                return (

                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{
                      x: 5,
                      backgroundColor: '#f8f8f8'
                    }}
                    className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl cursor-pointer transition-colors flex-wrap"
                  >

                    <div className="w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                      <Icon size={21} />
                    </div>

                    <div className="flex-1 min-w-[130px]">

                      <h3 className="font-bold text-sm">
                        {item.title}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        {item.description}
                      </p>

                    </div>

                    <div className="mr-3">

                      <p className="text-xs text-gray-400">
                        Score
                      </p>

                      <p className="font-bold text-sm">
                        {item.score}
                      </p>

                    </div>

                    <span className="bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                      Completed
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-gray-400 hidden sm:block"
                    />

                  </motion.div>

                )
              })}

            </div>

          </section>


          {/* Bottom motivational section */}

          <motion.section
            variants={itemVariants}
            whileHover={{ scale: 1.01 }}
            className="relative overflow-hidden bg-black text-white rounded-2xl p-6 md:p-8 mb-5"
          >

            <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-[80px]" />

            <div className="relative z-10">

              <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold mb-3">
                <Sparkles size={16} />
                YOUR NEXT MILESTONE
              </div>

              <h2 className="text-2xl md:text-3xl font-bold max-w-lg">
                Every interview brings you closer to your dream job.
              </h2>

              <p className="text-gray-400 text-sm mt-3 max-w-lg">
                Keep practicing, improve your weak areas, and let AI help you become interview-ready.
              </p>

              <motion.button
                whileHover={{
                  scale: 1.05,
                  backgroundColor: '#e5e5e5'
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/interview')}
                className="mt-6 bg-white text-black px-5 py-3 rounded-xl text-sm font-bold flex items-center gap-2"
              >
                Start an Interview
                <ArrowUpRight size={17} />
              </motion.button>

            </div>

          </motion.section>

        </motion.div>

      </motion.main>

    </div>
  )
}


// Radar Chart Component

const RadarChart = ({ values }) => {

  const labels = [
    'Correctness',
    'Clarity',
    'Relevance',
    'Detail',
    'Efficiency',
    'Communication',
    'Problem Solving',
    'Creativity'
  ]

  const center = 150
  const radius = 85

  const getPoint = (value, index) => {

    const angle = (Math.PI * 2 * index / 8) - Math.PI / 2
    const distance = radius * value / 100

    return {
      x: center + distance * Math.cos(angle),
      y: center + distance * Math.sin(angle)
    }
  }

  const points = values.map((value, index) => {

    const point = getPoint(value, index)

    return `${point.x},${point.y}`

  }).join(' ')


  return (

    <svg
      viewBox="0 0 300 300"
      className="w-full max-w-[340px] overflow-visible"
    >

      {/* Radar Grid */}

      {[0.25, 0.5, 0.75, 1].map((scale, index) => {

        const gridPoints = labels.map((_, i) => {

          const point = getPoint(100 * scale, i)

          return `${point.x},${point.y}`

        }).join(' ')

        return (

          <polygon
            key={index}
            points={gridPoints}
            fill="none"
            stroke="#454545"
            strokeWidth="1"
          />

        )
      })}


      {/* Axis and Labels */}

      {labels.map((label, index) => {

        const point = getPoint(100, index)
        const textPoint = getPoint(125, index)

        return (

          <g key={label}>

            <line
              x1={center}
              y1={center}
              x2={point.x}
              y2={point.y}
              stroke="#454545"
            />

            <text
              x={textPoint.x}
              y={textPoint.y}
              fill="#999"
              fontSize="9"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {label}
            </text>

          </g>

        )
      })}


      {/* Animated Data Area */}

      <motion.polygon
        points={points}
        fill="rgba(255,255,255,0.15)"
        stroke="white"
        strokeWidth="2"
        initial={{
          opacity: 0,
          scale: 0.2
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1,
          ease: 'easeOut'
        }}
        style={{
          transformOrigin: '150px 150px'
        }}
      />

    </svg>

  )
}

export default Dashboard
