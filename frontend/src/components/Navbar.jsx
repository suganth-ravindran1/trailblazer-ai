import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon, Bell, CloudSun, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full px-6 py-4 backdrop-blur-md border-b border-white/5 bg-brand-dark/30">
      <div className="flex items-center justify-between">
        
        {/* Search / Left bar indicator */}
        <div className="flex items-center gap-3">
          <Globe className="h-5 w-5 text-brand-primary animate-spin-slow" />
          <span className="hidden md:inline-block text-xs font-medium tracking-wider uppercase text-brand-muted">
            Solo Travel Intel Core v1.0
          </span>
        </div>

        {/* Action Panel */}
        <div className="flex items-center gap-4">
          
          {/* Weather Widget Fallback */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-xs text-brand-muted">
            <CloudSun className="h-4 w-4 text-amber-400" />
            <span>Goa: 31°C Sunny</span>
          </div>

          {/* Notifications button */}
          <button className="relative p-2 rounded-full hover:bg-white/5 border border-transparent hover:border-white/5 text-brand-muted hover:text-slate-100 transition-all">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-accent animate-ping"></span>
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-accent"></span>
          </button>

          {/* User profile capsule */}
          {user && (
            <div className="flex items-center gap-3 pl-3 border-l border-white/10">
              <div className="flex flex-col text-right hidden sm:flex">
                <span className="text-xs font-semibold text-slate-200">{user.name}</span>
                <span className="text-[10px] text-brand-primary font-medium tracking-wider uppercase">
                  {user.travelStyle}
                </span>
              </div>
              
              <div className="relative group">
                <button className="flex items-center justify-center h-9 w-9 rounded-full bg-gradient-to-tr from-brand-primary to-brand-accent text-brand-dark font-bold text-sm tracking-wide shadow-neon-glow hover:scale-105 transition-all">
                  {user.name.charAt(0).toUpperCase()}
                </button>

                {/* Dropdown Menu on Hover */}
                <div className="absolute right-0 mt-2 w-48 py-1 rounded-xl glass-panel border border-white/10 shadow-glass opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 ease-out z-50">
                  <div className="px-4 py-2 border-b border-white/5 flex flex-col">
                    <span className="text-xs text-slate-400">Signed in as</span>
                    <span className="text-xs font-bold text-slate-200 truncate">{user.email}</span>
                  </div>
                  
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2 px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-white/5 transition-all"
                  >
                    <UserIcon className="h-4 w-4 text-brand-primary" />
                    My Dashboard
                  </Link>
                  
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 w-full text-left px-4 py-2 text-xs text-rose-400 hover:text-rose-200 hover:bg-rose-500/10 border-t border-white/5 transition-all"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
