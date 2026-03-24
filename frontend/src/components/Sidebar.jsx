import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf, LogOut, LayoutDashboard, PlusCircle, Trophy, Gift, User, Settings, HelpCircle, Star } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const menuItems = [
    { path: '/dashboard', icon: <LayoutDashboard size={22} />, label: 'Dashboard' },
    { path: '/log-action', icon: <PlusCircle size={22} />, label: 'Log Action' },
    { path: '/leaderboard', icon: <Trophy size={22} />, label: 'Leaderboard' },
    { path: '/rewards', icon: <Gift size={22} />, label: 'Rewards' },
  ];

  return (
    <aside className="w-72 bg-white dark:bg-slate-900 h-screen fixed left-0 top-0 border-r border-primary-50 dark:border-slate-800 shadow-[20px_0_40px_rgba(0,0,0,0.02)] flex flex-col z-50">
      <div className="p-8 flex items-center gap-3">
        <div className="bg-gradient-to-br from-primary-400 to-primary-600 p-2.5 rounded-2xl shadow-lg shadow-primary-200">
          <Leaf className="text-white" size={28} />
        </div>
        <h1 className="text-2xl font-black text-primary-900 dark:text-white tracking-tighter">Green<span className="text-primary-600">Tracker</span></h1>
      </div>
      
      <nav className="flex-1 px-6 space-y-2 mt-4">
        <p className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-4 px-4">Main Menu</p>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path}
              to={item.path} 
              className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-200 translate-x-2' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-700 dark:hover:text-primary-400'
              }`}
            >
              <span className={`${isActive ? 'text-white' : 'text-gray-400 group-hover:text-primary-500'} transition-colors`}>
                {item.icon}
              </span>
              <span className="font-bold text-[15px]">{item.label}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>}
            </Link>
          );
        })}

        <div className="pt-8 space-y-2">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-4 px-4">Support</p>
          <Link 
            to="/settings"
            className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group ${
              location.pathname === '/settings' 
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-200 translate-x-2' 
                : 'text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-700 dark:hover:text-primary-400'
            }`}
          >
            <Settings size={22} className={location.pathname === '/settings' ? 'text-white' : 'text-gray-400 group-hover:text-primary-500'} />
            <span className="font-bold text-[15px]">Settings</span>
            {location.pathname === '/settings' && <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>}
          </Link>
          <Link 
            to="/help"
            className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group ${
              location.pathname === '/help' 
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-200 translate-x-2' 
                : 'text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-700 dark:hover:text-primary-400'
            }`}
          >
            <HelpCircle size={22} className={location.pathname === '/help' ? 'text-white' : 'text-gray-400 group-hover:text-primary-500'} />
            <span className="font-bold text-[15px]">Help Center</span>
            {location.pathname === '/help' && <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>}
          </Link>
        </div>
      </nav>

      <div className="p-6 mt-auto">
        <div className="bg-primary-50 dark:bg-slate-800 rounded-3xl p-6 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 text-primary-100 dark:text-slate-700 group-hover:scale-110 transition-transform duration-500">
            <User size={80} />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-black text-primary-400 uppercase tracking-widest mb-1">User Profile</p>
            <p className="font-black text-primary-900 dark:text-white text-lg truncate">{user.name}</p>
            <div className="flex items-center gap-1.5 mt-1 bg-white/50 dark:bg-slate-700/50 w-fit px-2 py-0.5 rounded-full border border-primary-100 dark:border-slate-600">
              <Star size={10} className="text-amber-500 fill-amber-500" />
              <span className="text-[10px] font-black text-primary-700 dark:text-primary-300 uppercase">Pro Member</span>
            </div>
            <button
              onClick={handleLogout}
              className="mt-4 flex items-center gap-2 text-red-500 hover:text-red-600 font-black text-xs uppercase tracking-widest transition-colors"
            >
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
