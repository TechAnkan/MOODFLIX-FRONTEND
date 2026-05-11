import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <div className="min-h-screen font-sans bg-gray-900">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<div className="flex h-screen items-center justify-center text-4xl neon-text-accent">Dashboard</div>} />
      </Routes>
    </div>
  );
}

export default App;
