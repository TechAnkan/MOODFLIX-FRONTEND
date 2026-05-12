import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DashboardLayout from './components/dashboard/DashboardLayout';
import Home from './pages/dashboard/Home';
import Discover from './pages/dashboard/Discover';
import Celebrities from './pages/dashboard/Celebrities';
import Library from './pages/dashboard/Library';
import Settings from './pages/dashboard/Settings';

function App() {
  return (
    <div className="min-h-screen font-sans bg-gray-900">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="discover" element={<Discover />} />
          <Route path="celebrities" element={<Celebrities />} />
          
          <Route path="library/recent" element={<Library title="Recent Activity" description="Movies you've interacted with recently." />} />
          <Route path="library/playlist" element={<Library title="My Playlists" description="Curated collections of your favorite films." />} />
          <Route path="library/watchlist" element={<Library title="Watchlist" description="Movies you plan to watch in the future." />} />
          <Route path="library/completed" element={<Library title="Completed" description="Movies you have already watched." />} />
          
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
