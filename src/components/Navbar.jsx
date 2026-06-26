import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Utensils, Heart, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  
  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary/20 p-2 rounded-xl group-hover:bg-primary/30 transition-colors">
            <Utensils className="w-6 h-6 text-primary" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Recipe<span className="text-primary">App</span>
          </span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link 
            to="/" 
            className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === '/' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            Home
          </Link>
          <Link 
            to="/favorites" 
            className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${location.pathname === '/favorites' ? 'text-primary' : 'text-muted-foreground'}`}
          >
            <Heart className="w-4 h-4" />
            <span>Favorites</span>
          </Link>

          {user ? (
            <div className="flex items-center gap-4 border-l border-white/10 pl-6">
              <div className="flex items-center gap-2 text-sm text-slate-300 font-medium bg-slate-800/60 py-1.5 px-3.5 rounded-xl border border-white/5">
                <User className="w-4 h-4 text-primary" />
                <span>{user.name}</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4 border-l border-white/10 pl-6">
              <Link 
                to="/login"
                className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === '/login' ? 'text-primary' : 'text-muted-foreground'}`}
              >
                Login
              </Link>
              <Link 
                to="/register"
                className="bg-primary hover:bg-primary/95 text-primary-foreground px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-[0_0_15px_rgba(245,158,11,0.15)] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
