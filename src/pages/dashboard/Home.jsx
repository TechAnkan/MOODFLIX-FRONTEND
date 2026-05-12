import { Search, Sparkles, Play, Plus, Camera } from 'lucide-react';
import { useState, useRef } from 'react';
import { trendingMovies, categories } from '../../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const videoRef = useRef(null);

  const startDiagnosis = async () => {
    setIsDiagnosing(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      // Fallback or error handling can go here
    }
  };

  const stopDiagnosis = () => {
    setIsDiagnosing(false);
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  return (
    <div className="min-h-screen pb-20 relative">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-gray-900/80 backdrop-blur-md border-b border-gray-800 px-8 py-4 flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search movies, TV shows, celebrities..." 
            className="w-full bg-gray-800 text-white rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500 border border-gray-700"
          />
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-red-500 to-orange-500 cursor-pointer border-2 border-gray-800 hover:border-gray-600 transition-all flex items-center justify-center font-bold text-white shadow-lg">
            U
          </div>
        </div>
      </header>

      {/* Mood Diagnose Hero Section - Balanced Size */}
      <div className="px-8 mt-6">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative w-full rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(239,68,68,0.15)] border border-red-500/20 group cursor-pointer"
          onClick={startDiagnosis}
        >
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-black z-0"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay z-0"></div>
          
          {/* Glowing orbs */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 z-0 group-hover:bg-red-500/30 transition-colors duration-700"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-orange-500/10 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 z-0"></div>

          <div className="relative z-10 px-8 py-10 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 font-semibold text-xs mb-5 uppercase tracking-widest">
                <Sparkles size={14} />
                AI Powered Recommendations
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-5 drop-shadow-xl">
                What are you in the mood for?
              </h2>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed max-w-xl">
                Skip the endless scrolling. Let our AI analyze your expression and instantly suggest the perfect movie for your current vibe.
              </p>
              <button 
                onClick={(e) => { e.stopPropagation(); startDiagnosis(); }}
                className="group/btn relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold rounded-xl shadow-[0_5px_20px_rgba(239,68,68,0.4)] hover:shadow-[0_5px_30px_rgba(239,68,68,0.6)] transition-all hover:-translate-y-1 active:scale-95 overflow-hidden text-lg"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                <Camera size={22} className="relative z-10" />
                <span className="relative z-10">Start Live Diagnosis</span>
              </button>
            </div>

            {/* Visual element on right */}
            <div className="hidden lg:flex relative w-48 h-48 items-center justify-center mr-8">
              <div className="absolute inset-0 border-4 border-dashed border-red-500/30 rounded-full animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute inset-3 border-2 border-orange-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              <div className="w-32 h-32 bg-gray-950 rounded-full flex items-center justify-center shadow-2xl border border-gray-800 z-10">
                <Camera size={48} className="text-gray-600 group-hover:text-red-500 transition-colors duration-500" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Content Area (Full Width Grid) */}
      <div className="px-8 mt-10 space-y-12">
        
        {/* Trending Movies Slider */}
        <section className="relative group/slider">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              Trending Now <span className="text-red-500">🔥</span>
            </h3>
            <div className="flex items-center gap-4">
              <button className="text-gray-400 hover:text-white text-sm font-semibold uppercase tracking-wider transition-colors">
                View All
              </button>
              <div className="w-px h-4 bg-gray-700"></div>
              <div className="flex gap-2">
                <button 
                  onClick={() => document.getElementById('trending-slider').scrollBy({ left: -400, behavior: 'smooth' })}
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-gray-700 transition-colors"
                >
                  ←
                </button>
                <button 
                  onClick={() => document.getElementById('trending-slider').scrollBy({ left: 400, behavior: 'smooth' })}
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-gray-700 transition-colors"
                >
                  →
                </button>
              </div>
            </div>
          </div>
          
          <div id="trending-slider" className="flex gap-6 overflow-x-auto pb-4 pt-2 custom-scrollbar snap-x scroll-smooth">
            {/* We duplicate the movies a bit to show off the sliding effect better */}
            {[...trendingMovies, ...trendingMovies, ...trendingMovies].map((movie, idx) => (
              <div key={`${movie.id}-${idx}`} className="w-[160px] md:w-[200px] lg:w-[240px] flex-none group cursor-pointer snap-start shrink-0">
                <div className="relative rounded-xl overflow-hidden aspect-[2/3] shadow-lg mb-3">
                  <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-red-600/90 backdrop-blur-sm flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-300 hover:bg-red-500">
                      <Play size={20} fill="white" className="ml-1" />
                    </div>
                  </div>
                </div>
                <h4 className="text-white font-semibold truncate text-base group-hover:text-red-500 transition-colors">{movie.title}</h4>
                <div className="flex items-center justify-between mt-1 text-xs md:text-sm">
                  <span className="text-gray-400">{movie.genre}</span>
                  <span className="text-yellow-500 font-bold flex items-center gap-1">⭐ {movie.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-white">Browse Categories</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat) => (
              <div key={cat.id} className={`bg-gradient-to-br ${cat.color} p-6 rounded-2xl cursor-pointer hover:-translate-y-2 transition-transform shadow-lg relative overflow-hidden group flex flex-col items-center justify-center gap-3 aspect-square`}>
                <span className="text-5xl group-hover:scale-125 transition-transform duration-500 drop-shadow-md">{cat.icon}</span>
                <h4 className="text-white font-bold text-xl relative z-10">{cat.name}</h4>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* Mood Diagnose Overlay (Live Chat/Camera) */}
      <AnimatePresence>
        {isDiagnosing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-gray-900 border border-gray-700 w-full max-w-5xl h-[80vh] rounded-3xl shadow-2xl flex overflow-hidden relative"
            >
              {/* Close Button */}
              <button 
                onClick={stopDiagnosis}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 hover:bg-red-500 text-white rounded-full flex items-center justify-center transition-colors"
              >
                ✕
              </button>

              {/* Left Side: Chat/AI Communication */}
              <div className="flex-1 flex flex-col p-8 border-r border-gray-800">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center">
                    <Sparkles size={20} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">MoodFlix AI</h2>
                    <p className="text-green-400 text-sm flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Analyzing Live</p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6">
                  {/* Chat bubbles */}
                  <div className="flex gap-4 max-w-[80%]">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-red-500 to-orange-500 flex-shrink-0"></div>
                    <div className="bg-gray-800 p-4 rounded-2xl rounded-tl-sm text-gray-200">
                      Hello! I'm opening your camera to see how you're feeling today. Talk to me or just relax while I find the perfect movie for your current mood.
                    </div>
                  </div>
                  <div className="flex gap-4 max-w-[80%] ml-auto flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-gray-700 flex-shrink-0 flex items-center justify-center text-xs">U</div>
                    <div className="bg-red-600 p-4 rounded-2xl rounded-tr-sm text-white">
                      I've had a really long day at work. Just need something to unwind.
                    </div>
                  </div>
                  <div className="flex gap-4 max-w-[80%]">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-red-500 to-orange-500 flex-shrink-0"></div>
                    <div className="bg-gray-800 p-4 rounded-2xl rounded-tl-sm text-gray-200 border border-gray-700">
                      <p className="mb-2">I detect a mix of <strong>exhaustion (78%)</strong> and a need for <strong>comfort (65%)</strong> from your expression and tone.</p>
                      <p>How about a lighthearted comedy or a visually stunning fantasy movie to escape for a bit?</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 relative">
                  <input type="text" placeholder="Type a message..." className="w-full bg-gray-950 border border-gray-700 rounded-full py-4 pl-6 pr-14 text-white focus:outline-none focus:border-red-500" />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700">
                    ↗
                  </button>
                </div>
              </div>

              {/* Right Side: Camera & Suggestions */}
              <div className="w-[400px] bg-black p-6 flex flex-col relative">
                {/* Camera Feed Container */}
                <div className="relative w-full aspect-[4/3] bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 mb-6 group">
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    muted 
                    className="w-full h-full object-cover transform scale-x-[-1]" 
                  />
                  
                  {/* Scanning Overlay Effect */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-500/50 rounded-2xl transition-colors duration-500">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-red-500/50 shadow-[0_0_15px_#ef4444] animate-[scan_2s_ease-in-out_infinite]"></div>
                  </div>
                  
                  {/* Live Stats Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md rounded-xl p-3 border border-white/10">
                    <div className="flex justify-between items-center mb-1 text-xs text-gray-400">
                      <span>Primary Emotion</span>
                      <span>Confidence</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold text-white">
                      <span className="text-yellow-400">Tired / Relaxed</span>
                      <span>82%</span>
                    </div>
                    <div className="w-full bg-gray-700 h-1 mt-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-full w-[82%]"></div>
                    </div>
                  </div>
                </div>

                {/* Instant Suggestions based on live feed */}
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                  <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-4">Live Suggestions</h3>
                  <div className="space-y-4">
                    {[1, 2, 3].map((item) => (
                      <div key={item} className="flex gap-4 bg-gray-900 p-3 rounded-xl border border-gray-800 hover:border-gray-600 cursor-pointer transition-colors group">
                        <img src={`https://image.tmdb.org/t/p/w200${trendingMovies[item].poster}`} className="w-16 h-24 object-cover rounded-md" alt="Poster" />
                        <div className="flex-1 py-1">
                          <h4 className="text-white font-bold group-hover:text-red-500 transition-colors line-clamp-1">{trendingMovies[item].title}</h4>
                          <p className="text-xs text-gray-400 mt-1">{trendingMovies[item].genre}</p>
                          <div className="mt-2 inline-block px-2 py-1 bg-red-500/20 text-red-400 text-[10px] rounded font-semibold">
                            95% Match
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Home;
