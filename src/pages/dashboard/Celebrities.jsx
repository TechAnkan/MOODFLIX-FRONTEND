import { mockCelebrities, trendingMovies } from '../../data/mockData';
import { useState } from 'react';
import { Search, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Celebrities = () => {
  const [selectedCeleb, setSelectedCeleb] = useState(null);

  return (
    <div className="min-h-screen p-8 relative">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Celebrities</h1>
          <p className="text-gray-400">Discover movies by your favorite actors and directors.</p>
        </div>
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search celebrity..." 
            className="w-full bg-gray-800 text-white rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500 border border-gray-700"
          />
        </div>
      </header>

      {/* Celebrities Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
        {mockCelebrities.map((celeb) => (
          <div 
            key={celeb.id} 
            className="group flex flex-col items-center cursor-pointer"
            onClick={() => setSelectedCeleb(celeb)}
          >
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-4 border-4 border-gray-800 group-hover:border-red-500 transition-colors shadow-lg">
              <img 
                src={celeb.image} 
                alt={celeb.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <h3 className="text-white font-semibold text-center group-hover:text-red-400 transition-colors">{celeb.name}</h3>
          </div>
        ))}
      </div>

      {/* Selected Celebrity Modal/Details View */}
      <AnimatePresence>
        {selectedCeleb && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setSelectedCeleb(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-gray-900 border border-gray-700 w-full max-w-6xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedCeleb(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 hover:bg-red-500 text-white rounded-full flex items-center justify-center transition-colors"
              >
                ✕
              </button>

              {/* Left Side: Profile */}
              <div className="w-full md:w-1/3 bg-gray-950 p-8 flex flex-col items-center justify-center border-r border-gray-800">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)] mb-6">
                  <img src={selectedCeleb.image} alt={selectedCeleb.name} className="w-full h-full object-cover" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2 text-center">{selectedCeleb.name}</h2>
                <p className="text-gray-400 text-center text-sm px-4">
                  Known for exceptional performances across various critically acclaimed movies. 
                </p>
                <div className="mt-8 flex gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">42</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Movies</p>
                  </div>
                  <div className="w-px h-10 bg-gray-800"></div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">12</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Awards</p>
                  </div>
                </div>
              </div>

              {/* Right Side: Movies Grid */}
              <div className="w-full md:w-2/3 p-8 overflow-y-auto custom-scrollbar">
                <h3 className="text-2xl font-bold text-white mb-6">Known For</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                  {/* Using trending movies as mock data for their movies */}
                  {trendingMovies.map((movie, index) => (
                    <div key={`${movie.id}-${index}`} className="group cursor-pointer">
                      <div className="relative rounded-xl overflow-hidden aspect-[2/3] shadow-lg mb-3">
                        <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-500 transition-colors">
                            <Play size={20} fill="white" className="ml-1" />
                          </div>
                        </div>
                      </div>
                      <h4 className="text-white font-semibold truncate text-sm group-hover:text-red-500 transition-colors">{movie.title}</h4>
                      <p className="text-gray-400 text-xs">{movie.genre}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Celebrities;
