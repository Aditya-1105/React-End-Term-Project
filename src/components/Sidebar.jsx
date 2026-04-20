import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, CreditCard, Clock, Activity, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/planner', label: 'Planner', icon: Users },
  { path: '/spend', label: 'Spend', icon: CreditCard },
  { path: '/skeleton', label: 'Skeleton', icon: Clock },
  { path: '/workout', label: 'Workout', icon: Activity },
];

export default function Sidebar({ children }) {
  const { logout } = useAuth();
  
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-offwhite">
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-forest text-offwhite border-t border-forest z-50 flex justify-around items-center px-2 py-3 pb-safe">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center p-2 text-xs font-body transition-colors ${isActive ? 'text-amber' : 'text-offwhite/70'}`
            }
          >
            <item.icon size={22} className="mb-1" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col w-64 bg-forest text-offwhite fixed h-full z-40 shadow-xl">
        <div className="p-8">
        <h1 className="font-display text-5xl font-bold text-amber tracking-wider leading-none">ROSTER</h1>  
        <h2 className="font-display text-1xl font-bold text-amber tracking-wider leading-none">Not your generic ToDo App</h2>      </div>
        <div className="flex-1 flex flex-col pt-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-8 py-4 font-body transition-colors ${
                  isActive 
                    ? 'border-l-4 border-amber text-amber bg-black/10' 
                    : 'border-l-4 border-transparent text-offwhite hover:bg-black/5 hover:text-amber'
                }`
              }
            >
              <item.icon size={20} className="mr-4" />
              <span className="text-sm uppercase tracking-widest">{item.label}</span>
            </NavLink>
          ))}
        </div>
        <div className="p-8">
          <button 
            onClick={logout} 
            className="flex items-center text-offwhite/50 hover:text-amber font-body transition-colors w-full text-left uppercase tracking-widest text-sm"
          >
            <LogOut size={20} className="mr-4" />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 mb-20 md:mb-0 p-6 md:p-12 overflow-y-auto w-full">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
