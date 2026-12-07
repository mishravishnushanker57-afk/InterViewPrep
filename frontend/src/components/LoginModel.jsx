
import React from 'react'
import { FaGoogle } from 'react-icons/fa'
import { FiX, FiShield } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { signInWithPopup } from 'firebase/auth'
import { auth, provider } from '../utils/firebase'
import api from '../utils/axios'

function LoginModel({ onClose ,setUser}) {

  const handleGoogleAuth = async ()=>{
    try{

         const result = await signInWithPopup(auth,provider);
        const token = await result.user.getIdToken();

        const response = await api.post("/api/auth/login" , {token})
        setUser(response?.data)

        onClose();
        console.log(response.data)

    } catch (error){

    console.log(error);

    }
  }


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md px-4">

      <div className="relative w-full max-w-sm bg-[#0A0A0A]/80 backdrop-blur-2xl border border-white/10 rounded-[28px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.25)]">

        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />

        <div className="relative p-7">

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
          >
            <FiX size={18} />
          </button>

          {/* Heading */}
          <h2 className="text-2xl font-semibold text-white mb-2">
            Sign In to <span className="text-blue-400">InterViewPrep</span>
          </h2>

          <p className="text-sm text-white/50 mb-8">
            Continue your interview preparation journey.
          </p>

          {/* Google Login Button */}
          <motion.button
            onClick={handleGoogleAuth}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-medium transition-colors"
          >
            <FaGoogle className="text-lg" />
            Continue with Google
          </motion.button>

        </div>

        {/* Footer */}
        <div className="relative flex items-center justify-center gap-2 py-4 px-5 bg-black/50 border-t border-white/[0.06]">
          <FiShield className="text-green-400" size={14} />

          <p className="text-[11px] tracking-wide text-white/40">
            Secured Authentication with <span className="text-white/70 font-medium">Firebase</span>
          </p>
        </div>

      </div>
    </div>
  )
}

export default LoginModel
