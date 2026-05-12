import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-900 text-white font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 ml-64 overflow-y-auto relative custom-scrollbar">
        {/* The Outlet renders the child routes (Home, Discover, etc.) */}
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
