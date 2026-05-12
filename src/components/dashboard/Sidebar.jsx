import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Users, Clock, ListVideo, Bookmark, CheckSquare, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Home', path: '/dashboard', icon: <Home size={20} /> },
    { name: 'Discover', path: '/dashboard/discover', icon: <Compass size={20} /> },
    { name: 'Celebrities', path: '/dashboard/celebrities', icon: <Users size={20} /> },
  ];

  const libraryItems = [
    { name: 'Recent', path: '/dashboard/library/recent', icon: <Clock size={20} /> },
    { name: 'Playlist', path: '/dashboard/library/playlist', icon: <ListVideo size={20} /> },
    { name: 'Watchlist', path: '/dashboard/library/watchlist', icon: <Bookmark size={20} /> },
    { name: 'Completed', path: '/dashboard/library/completed', icon: <CheckSquare size={20} /> },
  ];

  const generalItems = [
    { name: 'Settings', path: '/dashboard/settings', icon: <Settings size={20} /> },
    { name: 'Log Out', path: '/', icon: <LogOut size={20} /> }, // Redirects to landing for now
  ];

  const NavItem = ({ item }) => {
    const isActive = location.pathname === item.path;
    return (
      <Link
        to={item.path}
        className={`flex items-center gap-4 px-6 py-3 transition-colors duration-200 border-r-4 ${
          isActive
            ? 'bg-red-500/10 text-red-500 border-red-500'
            : 'text-gray-400 hover:text-white hover:bg-gray-800/50 border-transparent'
        }`}
      >
        {item.icon}
        <span className="font-medium text-sm">{item.name}</span>
      </Link>
    );
  };

  return (
    <div className="w-64 h-screen bg-gray-950 flex flex-col fixed left-0 top-0 border-r border-gray-800 z-50">
      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold tracking-widest text-red-600 uppercase">
          MoodFlix<span className="text-white">.</span>
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-8 custom-scrollbar">
        {/* Menu Section */}
        <div>
          <h2 className="px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Menu</h2>
          <div className="flex flex-col">
            {menuItems.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </div>
        </div>

        {/* Library Section */}
        <div>
          <h2 className="px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Library</h2>
          <div className="flex flex-col">
            {libraryItems.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </div>
        </div>

        {/* General Section */}
        <div>
          <h2 className="px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">General</h2>
          <div className="flex flex-col">
            {generalItems.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
