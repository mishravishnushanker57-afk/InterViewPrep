
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

import {
  Plus,
  FileText,
  Map,
  Star,
  Sparkles,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  X
} from 'lucide-react'


const Sidebar = ({
  user,
  onNewInterview,
  onLogout,
  sidebarOpen,
  setSidebarOpen,
  mobileOpen,
  setMobileOpen
}) => {

  const navigate = useNavigate()

  const agents = [
    {
      name: 'Resume Builder',
      icon: FileText,
      path: '/resume'
    },
    {
      name: 'Roadmap Builder',
      icon: Map,
      path: '/roadmap'
    },
    {
      name: 'Resume Scorer',
      icon: Star,
      path: '/resume-scorer'
    }
  ]

  const collapsed = sidebarOpen

  const handleNavigation = (path) => {
    navigate(path)
    setMobileOpen(false)
  }


  return (
    <>

      {/* Mobile Overlay */}

      <AnimatePresence>

        {mobileOpen && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          />

        )}

      </AnimatePresence>


      {/* Sidebar */}

      <motion.aside

        initial={false}

        animate={{
          width: collapsed ? 78 : 260
        }}

        transition={{
          width: {
            duration: 0.3,
            ease: 'easeInOut'
          }
        }}

        className={`
          fixed top-0 left-0 z-50 h-screen
          bg-white border-r border-gray-200
          flex flex-col px-4
          transition-transform duration-300
          ${collapsed ? 'md:w-[78px]' : 'md:w-[260px]'}
          ${mobileOpen
            ? 'translate-x-0'
            : '-translate-x-full md:translate-x-0'
          }
        `}
      >

        {/* Logo */}

        <div className="h-[83px] flex items-center gap-3 border-b border-gray-100 shrink-0">

          <motion.div
            whileHover={{
              rotate: 10,
              scale: 1.08
            }}
            className="w-10 h-10 min-w-10 rounded-xl bg-black text-white flex items-center justify-center shadow-lg"
          >
            <Sparkles size={23} />
          </motion.div>


          <AnimatePresence mode="wait">

            {!collapsed && (

              <motion.h2
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="text-lg font-extrabold whitespace-nowrap"
              >
                InterViewPrep
              </motion.h2>

            )}

          </AnimatePresence>


          {/* Desktop Collapse */}

          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto text-gray-500 hover:text-black hidden md:block"
          >
            {collapsed
              ? <PanelLeftOpen size={19} />
              : <PanelLeftClose size={19} />
            }
          </motion.button>


          {/* Mobile Close */}

          <button
            onClick={() => setMobileOpen(false)}
            className="ml-auto text-gray-500 md:hidden"
          >
            <X size={20} />
          </button>

        </div>


        {/* Create Interview */}

        <div className="py-5">

          <motion.button

            whileHover={{
              scale: 1.03,
              boxShadow: '0px 8px 25px rgba(0,0,0,0.2)'
            }}

            whileTap={{
              scale: 0.95
            }}

            onClick={() => {
              onNewInterview()
              setMobileOpen(false)
            }}

            title="Create Interview"

            className={`
              bg-black text-white rounded-xl
              h-11 flex items-center gap-3
              font-semibold text-sm
              hover:bg-gray-800 transition
              shadow-md
              ${collapsed
                ? 'w-11 justify-center px-0'
                : 'w-full px-4'
              }
            `}
          >

            <Plus size={20} />

            {!collapsed && (
              <span>Create Interview</span>
            )}

          </motion.button>

        </div>


        {/* Agents Section */}

        <div className="flex flex-col gap-2">

          {!collapsed && (

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[11px] font-bold tracking-widest text-gray-400 mb-2 px-1"
            >
              AGENTS
            </motion.p>

          )}


          {agents.map((agent, index) => {

            const Icon = agent.icon

            return (

              <motion.button

                key={agent.name}

                initial={{
                  opacity: 0,
                  x: -10
                }}

                animate={{
                  opacity: 1,
                  x: 0
                }}

                transition={{
                  delay: index * 0.08
                }}

                whileHover={{
                  x: collapsed ? 0 : 5,
                  backgroundColor: '#f3f3f3'
                }}

                whileTap={{
                  scale: 0.96
                }}

                title={agent.name}

                onClick={() => handleNavigation(agent.path)}

                className={`
                  h-11 flex items-center gap-3
                  rounded-lg text-gray-500
                  hover:text-black
                  transition-colors text-sm font-medium
                  ${collapsed
                    ? 'justify-center px-0'
                    : 'px-3'
                  }
                `}
              >

                <Icon size={20} />

                {!collapsed && (
                  <span>{agent.name}</span>
                )}

              </motion.button>

            )

          })}

        </div>


        {/* Bottom Section */}

        <div className="mt-auto pb-4">


          {/* Interview Coins */}

          <motion.div

            whileHover={{
              y: -3,
              backgroundColor: '#252525'
            }}

            className={`
              bg-[#191919] text-white rounded-xl
              min-h-[58px] flex items-center gap-2
              mb-4 shadow-md
              transition-colors
              ${collapsed
                ? 'justify-center px-1'
                : 'px-3'
              }
            `}
          >

            <motion.div
              animate={{
                rotate: [0, 12, -12, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 3
              }}
            >
              <Sparkles
                size={19}
                className="text-yellow-400 shrink-0"
              />
            </motion.div>


            {!collapsed && (

              <div className="flex-1 min-w-0">

                <p className="text-[10px] text-gray-400 font-semibold">
                  INTERVIEW COINS
                </p>

                <h3 className="text-sm font-bold">
                  {user?.interviewCoin ?? 0}
                </h3>

              </div>

            )}


            <motion.button

              whileHover={{
                scale: 1.15,
                rotate: 90
              }}

              whileTap={{
                scale: 0.85
              }}

              onClick={() => handleNavigation('/pricing')}

              title="Buy Coins"

              className="w-6 h-6 rounded-full bg-gray-300 text-black flex items-center justify-center hover:bg-white shrink-0"
            >
              <Plus size={17} />
            </motion.button>

          </motion.div>


          {/* User Profile */}

          <div className="flex items-center gap-2 border-t border-gray-200 pt-4">

            <motion.div

              whileHover={{
                scale: 1.1
              }}

              className="w-9 h-9 min-w-9 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold"
            >
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </motion.div>


            {!collapsed && (

              <div className="flex-1 min-w-0">

                <h4 className="text-xs font-bold truncate">
                  {user?.name || 'User'}
                </h4>

                <p className="text-[10px] text-gray-400 truncate">
                  {user?.email || 'user@email.com'}
                </p>

              </div>

            )}


            <motion.button

              whileHover={{
                scale: 1.15,
                x: 3
              }}

              whileTap={{
                scale: 0.9
              }}

              onClick={onLogout}

              title="Logout"

              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <LogOut size={18} />
            </motion.button>

          </div>

        </div>

      </motion.aside>

    </>
  )
}

export default Sidebar
