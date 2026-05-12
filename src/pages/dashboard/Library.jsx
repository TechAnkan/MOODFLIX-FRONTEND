import { Play, MoreVertical } from 'lucide-react';
import { trendingMovies } from '../../data/mockData';

const Library = ({ title, description }) => {
  return (
    <div className="min-h-screen p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">{title}</h1>
        <p className="text-gray-400">{description}</p>
      </header>

      {/* Library Grid */}
      {trendingMovies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {/* Displaying movies (mocked) */}
          {[...trendingMovies, ...trendingMovies].map((movie, index) => (
            <div key={`${movie.id}-${index}`} className="group relative">
              <div className="relative rounded-xl overflow-hidden aspect-[2/3] shadow-lg mb-3">
                <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-500 transition-colors cursor-pointer shadow-lg shadow-red-500/30">
                    <Play size={24} fill="white" className="ml-1" />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-white font-semibold truncate pr-4">{movie.title}</h4>
                  <p className="text-gray-400 text-sm">{movie.genre}</p>
                </div>
                <button className="text-gray-400 hover:text-white pt-1">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="h-[50vh] flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6 opacity-50">
            <span className="text-4xl">🎬</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">It's empty here</h2>
          <p className="text-gray-400 max-w-sm">
            Add movies to your {title.toLowerCase()} and they will appear here.
          </p>
        </div>
      )}
    </div>
  );
};

export default Library;
