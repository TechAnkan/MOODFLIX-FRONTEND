import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero3D from '../components/Hero3D';

export default function LandingPage() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-950 text-white font-sans">
      {/* 3D Background */}
      <Hero3D />

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center bg-gradient-to-b from-transparent via-black/50 to-black/80">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-4"
        >
          <span className="px-4 py-1 text-sm font-semibold text-purple-300 uppercase tracking-widest border border-purple-500/30 rounded-full bg-purple-900/20 backdrop-blur-md">
            Next-Gen Movie Recommendations
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]">
            MoodFlix
          </span> AI
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="max-w-3xl mt-6 text-xl md:text-3xl text-gray-300 font-light"
        >
          Discover cinematic experiences perfectly tailored to your current emotional state.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-6 mt-12 w-full sm:w-auto"
        >
          <Link to="/signup" className="flex items-center justify-center px-10 py-5 text-xl font-bold text-white transition-all transform bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(236,72,153,0.6)]">
            Get Started Now
          </Link>
          <Link to="/login" className="flex items-center justify-center px-10 py-5 text-xl font-bold text-white transition-all transform border-2 border-white/20 rounded-full bg-white/5 backdrop-blur-md hover:bg-white/10 hover:scale-105 hover:border-white/40">
            Login to Account
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
