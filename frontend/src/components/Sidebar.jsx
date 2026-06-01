import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarRange,
  Compass,
  Utensils,
  Hotel,
  Coins,
  Bot,
  ShieldCheck,
  BookOpen,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  PlaneTakeoff
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const { isAuthenticated } = useAuth();

  const navigation = [
    { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, phase: 1 },
    { name: 'Itinerary Planner', to: '/itinerary', icon: CalendarRange, phase: 2 },
    { name: 'Destination Discover', to: '/discovery', icon: Compass, phase: 3, badge: 'Phase 3' },
    { name: 'Budget Food Finder', to: '/food', icon: Utensils, phase: 3, badge: 'Phase 3' },
    { name: 'Hostel Finder', to: '/hostels', icon: Hotel, phase: 3, badge: 'Phase 3' },
    { name: 'Expense Tracker', to: '/expenses', icon: Coins, phase: 4, badge: 'Phase 4' },
    { name: 'Solo AI Assistant', to: '/assistant', icon: Bot, phase: 5, badge: 'Phase 5' },
    { name: 'Solo Safety Center', to: '/safety', icon: ShieldCheck, phase: 5, badge: 'Phase 5' },
    { name: 'Travel Memories', to: '/journal', icon: BookOpen, phase: 6, badge: 'Phase 6' },
  ];

  if (!isAuthenticated) return null;

  return (
    <aside
      className={`fixed top-0 left-0 h-screen z-50 glass-panel border-r border-white/5 flex flex-col justify-between transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div>
        <div className={`flex items-center justify-between p-6 border-b border-white/5`}>
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-primary to-brand-accent text-brand-dark shadow-neon-glow hover:scale-105 transition-all">
              <PlaneTakeoff className="h-5 w-5" />
            </div>
            {!isCollapsed && (
              <span className="font-display font-extrabold text-sm tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-indigo-300">
                SOLOTRAVEL AI
              </span>
            )}
          </Link>
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:flex p-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-brand-muted hover:text-slate-200 transition-all"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="p-4 flex flex-col gap-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.phase <= 2 ? item.to : '#'}
              onClick={(e) => {
                if (item.phase > 2) {
                  e.preventDefault();
                  alert(`"${item.name}" is scheduled for development in ${item.badge}. Currently active: Phase 2.`);
                } else if (item.name === 'Itinerary Planner') {
                  e.preventDefault();
                  alert('Select a Trip from your Dashboard Cockpit to open its AI Itinerary Planner Canvas!');
                }
              }}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                  item.phase > 2
                    ? 'text-slate-600 hover:text-slate-400 cursor-not-allowed'
                    : isActive && item.name !== 'Itinerary Planner'
                    ? 'bg-gradient-to-r from-brand-primary/25 to-brand-accent/10 border-l-2 border-brand-primary text-slate-100 shadow-glass-glow'
                    : 'text-brand-muted hover:text-slate-200 hover:bg-white/5'
                }`
              }
            >
              <item.icon className={`h-5 w-5 ${item.phase > 2 ? 'opacity-30' : 'text-brand-primary'}`} />
              
              {!isCollapsed && (
                <div className="flex items-center justify-between w-full">
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-500 uppercase tracking-widest leading-none">
                      {item.badge.split(' ')[1]}
                    </span>
                  )}
                </div>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer Info / Settings */}
      <div className="p-4 border-t border-white/5">
        <div
          className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-semibold text-brand-muted hover:text-slate-200 hover:bg-white/5 cursor-pointer transition-all`}
        >
          <Settings className="h-5 w-5" />
          {!isCollapsed && <span>Core Settings</span>}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
