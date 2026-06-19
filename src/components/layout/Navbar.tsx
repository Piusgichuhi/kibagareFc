/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Menu, X, LogOut, User, DollarSign, Award, Calendar, Layers } from 'lucide-react';
import { UserSession } from '../../types';

// Correct logo import - choose ONE of these options:

// Option 1: If logo is in public folder (recommended for all frameworks)
const logo = '/logo.png';

// Option 2: If using Next.js with public folder
// const logo = '/logo.png';

// Option 3: If using Vite/CRA with assets folder
// import logo from '../../assets/logo.png';

// Option 4: If using external URL
// const logo = 'https://your-domain.com/logo.png';

// Note: File extension should be .png, .jpg, .jpeg, .svg, or .webp
// Make sure your actual file is named "logo.png" and not "logo.jpng"

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  session: UserSession;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export default function Navbar({ currentTab, setTab, session, onLogout, onOpenAuth }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'Match History', value: 'history' },
    { label: 'Roster & Team', value: 'gallery' },
    { label: 'Categories', value: 'categories' },
    { label: 'About Us', value: 'about' },
  ];

  const handleNavClick = (tabValue: string) => {
    setTab(tabValue);
    setIsOpen(false);
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-50 shadow-sm" id="navbar">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <span className="text-2xl font-extrabold tracking-tight text-emerald-700 transition duration-300 group-hover:scale-105 inline-flex items-center gap-2">
              <img 
                src={logo} 
                alt="Kibagare FC Logo" 
                className="h-8 w-8 object-contain"
                onError={(e) => {
                  // Fallback if logo doesn't load
                  e.currentTarget.style.display = 'none';
                }}
              />
              Kibagare
            </span>
            <span className="hidden sm:inline text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200/50 px-3 py-1 rounded-full uppercase tracking-wider">
              Slums FC
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1 font-medium">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`px-3 py-2 rounded-lg text-sm transition-all duration-150 ${
                  currentTab === item.value
                    ? 'bg-emerald-50 text-emerald-700 font-bold border-l-2 border-emerald-600'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Auth / Join button or user dashboard profile state */}
            {session.isLoggedIn && session.user ? (
              <div className="flex items-center gap-2 pl-4 border-l border-slate-200 ml-4">
                <button
                  onClick={() => handleNavClick('dashboard')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    currentTab === 'dashboard'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  <User size={14} />
                  <span>{session.user.name}</span>
                </button>
                <button
                  onClick={onLogout}
                  title="Sign out"
                  className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <div className="flex items-center pl-4 border-l border-slate-200 ml-4 gap-2">
                <button
                  onClick={onOpenAuth}
                  className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:bg-emerald-700 cursor-pointer active:scale-95 transition-all flex items-center gap-1"
                >
                  <User size={14} />
                  <span>Join Club</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden flex items-center gap-2">
            {session.isLoggedIn && session.user && (
              <button
                onClick={() => handleNavClick('dashboard')}
                className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg text-xs font-semibold"
              >
                <User size={12} />
                <span className="max-w-[80px] truncate">{session.user.name}</span>
              </button>
            )}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200/60 bg-white shadow-lg animate-in fade-in-50 duration-150">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition ${
                  currentTab === item.value
                    ? 'bg-emerald-50 text-emerald-700 border-l-4 border-emerald-600'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 border-t border-slate-150 px-2 flex flex-col gap-2">
              {session.isLoggedIn ? (
                <>
                  <button
                    onClick={() => handleNavClick('dashboard')}
                    className="w-full bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg text-xs font-semibold text-center hover:bg-slate-100 transition"
                  >
                    Manage Profile & Stats
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsOpen(false);
                    }}
                    className="w-full bg-rose-50 text-rose-700 px-4 py-2.5 rounded-lg text-xs font-semibold text-center hover:bg-rose-100 transition flex items-center justify-center gap-1"
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenAuth();
                  }}
                  className="w-full bg-emerald-600 text-white px-4 py-3 rounded-xl text-xs font-bold text-center shadow-md hover:bg-emerald-700 transition flex items-center justify-center gap-1.5"
                >
                  <User size={14} />
                  <span>Join the Kibagare Team</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}