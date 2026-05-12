import { Moon, Sun, Monitor, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

const Settings = () => {
  const [theme, setTheme] = useState('dark');

  return (
    <div className="min-h-screen p-8 max-w-4xl">
      <header className="mb-10">
        <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your app preferences and contact our team.</p>
      </header>

      {/* Theme Settings */}
      <section className="bg-gray-900 border border-gray-800 rounded-2xl p-8 mb-8 shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-6">Appearance</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Light Theme */}
          <div 
            onClick={() => setTheme('light')}
            className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
              theme === 'light' ? 'border-red-500 bg-red-500/10' : 'border-gray-700 bg-gray-800 hover:border-gray-500'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <Sun className={theme === 'light' ? 'text-red-500' : 'text-gray-400'} size={24} />
              <div className={`w-4 h-4 rounded-full border-2 ${theme === 'light' ? 'border-red-500 bg-red-500' : 'border-gray-500'}`}></div>
            </div>
            <h3 className="text-white font-semibold mb-1">Light Mode</h3>
            <p className="text-gray-400 text-sm">Bright and clean interface</p>
          </div>

          {/* Dark Theme */}
          <div 
            onClick={() => setTheme('dark')}
            className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
              theme === 'dark' ? 'border-red-500 bg-red-500/10' : 'border-gray-700 bg-gray-800 hover:border-gray-500'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <Moon className={theme === 'dark' ? 'text-red-500' : 'text-gray-400'} size={24} />
              <div className={`w-4 h-4 rounded-full border-2 ${theme === 'dark' ? 'border-red-500 bg-red-500' : 'border-gray-500'}`}></div>
            </div>
            <h3 className="text-white font-semibold mb-1">Dark Mode</h3>
            <p className="text-gray-400 text-sm">Cinematic and easy on eyes</p>
          </div>

          {/* System Theme */}
          <div 
            onClick={() => setTheme('system')}
            className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
              theme === 'system' ? 'border-red-500 bg-red-500/10' : 'border-gray-700 bg-gray-800 hover:border-gray-500'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <Monitor className={theme === 'system' ? 'text-red-500' : 'text-gray-400'} size={24} />
              <div className={`w-4 h-4 rounded-full border-2 ${theme === 'system' ? 'border-red-500 bg-red-500' : 'border-gray-500'}`}></div>
            </div>
            <h3 className="text-white font-semibold mb-1">System</h3>
            <p className="text-gray-400 text-sm">Sync with your OS</p>
          </div>
        </div>
      </section>

      {/* Contact Team */}
      <section className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-6">Contact Our Team</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-gray-400 mb-6">
              Have a question about MoodFlix AI or want to report a bug? We're here to help!
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                  <Mail size={18} className="text-red-500" />
                </div>
                <span>support@moodflix.ai</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                  <Phone size={18} className="text-red-500" />
                </div>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                  <MapPin size={18} className="text-red-500" />
                </div>
                <span>Silicon Valley, CA</span>
              </div>
            </div>
          </div>
          
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <textarea 
                placeholder="How can we help?" 
                rows="4"
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 resize-none"
              ></textarea>
            </div>
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Settings;
