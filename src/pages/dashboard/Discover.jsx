import { Search, Play } from 'lucide-react';
import { categories, trendingMovies } from '../../data/mockData';

const Discover = () => {
  return (
    <div className="min-h-screen p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Discover</h1>
        <p className="text-gray-400">Explore movies by category and find your next favorite.</p>
      </header>

      {/* Categories Grid */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className={`bg-gradient-to-br ${cat.color} p-6 rounded-2xl cursor-pointer hover:-translate-y-2 transition-transform shadow-lg relative overflow-hidden group flex flex-col items-center justify-center gap-2 aspect-square`}>
              <span className="text-4xl group-hover:scale-125 transition-transform duration-300">{cat.icon}</span>
              <h4 className="text-white font-bold text-lg">{cat.name}</h4>
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Mock "All Movies" Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Popular Releases</h2>
          <div className="flex gap-2">
            <select className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 outline-none focus:border-red-500">
              <option>Latest</option>
              <option>Top Rated</option>
              <option>Most Watched</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {/* Duplicating trendingMovies to fill the grid for demo purposes */}
          {[...trendingMovies, ...trendingMovies, ...trendingMovies].map((movie, index) => (
            <div key={`${movie.id}-${index}`} className="group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden aspect-[2/3] shadow-lg mb-3">
                <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-500 transition-colors">
                    <Play size={24} fill="white" className="ml-1" />
                  </div>
                </div>
              </div>
              <h4 className="text-white font-semibold truncate group-hover:text-red-500 transition-colors">{movie.title}</h4>
              <p className="text-gray-400 text-sm">{movie.genre}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Discover;
