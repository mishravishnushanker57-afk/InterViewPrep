import React, { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import { getCurrentUser } from './apis/user.api'
import Scorer from "./pages/Scorer";
import { getResume } from './apis/resume.api'
import { useDispatch } from 'react-redux'
import { setResume } from './redux/resumeSlice'
import ResumeBuilder from './pages/ResumeBuilder'
import InterviewStart from './pages/InterviewStart'
import InterviewPage from './pages/InterviewPage'
import InterviewReport from './pages/InterviewReport'

const App = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    const getUser = async () => {
      const data = await getCurrentUser()
      setUser(data?.user ?? null)
      setLoading(false)
    }

    getUser()
  }, [])

  useEffect(() => {
    const getResumeData = async () => {
      const result = await getResume()
      dispatch(setResume(result?.data ?? null))
    }

    getResumeData()
  }, [dispatch])

  if (loading) {
    return (
      <div className='fixed top-0 left-0 w-full z-[999]'>
        <div className='h-1 bg-black animate-pulse w-full'></div>
      </div>
    )
  }

  return (
    <Routes>
      <Route
        path='/'
        element={user ? <Navigate to="/dashboard" replace /> : <Home setUser={setUser} />}
      />

      <Route
        path='/dashboard'
        element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/" replace />}
      />

      <Route
        path='/resume-scorer'
        element={user ? <Scorer user={user} setUser={setUser} /> : <Navigate to="/" replace />}
      />

      <Route
        path='/resume'
        element={user ? <ResumeBuilder user={user} setUser={setUser} /> : <Navigate to="/" replace />}
      />

      <Route
        path='/interview'
        element={user ? <InterviewStart user={user} setUser={setUser} /> : <Navigate to="/" replace />}
      />

      <Route
        path='/interview/:id'
        element={user ? <InterviewPage user={user} setUser={setUser} /> : <Navigate to="/" replace />}
      />

      <Route
        path='/interview/:id/report'
        element={user ? <InterviewReport user={user} setUser={setUser} /> : <Navigate to="/" replace />}
      />
    </Routes>
  )
}

export default App
