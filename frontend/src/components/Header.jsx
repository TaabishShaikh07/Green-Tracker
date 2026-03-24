import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="fixed top-0 left-72 right-0 bg-white/50 backdrop-blur-xl border-b border-primary-100 h-24 z-40 flex items-center justify-end px-8">
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-bold text-primary-900 text-sm">{user?.name || 'Eco Warrior'}</p>
          <p className="text-xs text-primary-500 font-medium">{user?.email}</p>
        </div>
        <Link to="/settings" className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-black text-lg">
          {user?.name?.charAt(0) || 'E'}
        </Link>
        <button 
          onClick={logout}
          className="p-3 bg-primary-100/50 hover:bg-primary-100 rounded-full text-primary-600 transition-colors"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
