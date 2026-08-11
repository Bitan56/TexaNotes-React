import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Coins, 
  Plus, 
  User as UserIcon, 
  LogOut, 
  Menu, 
  X, 
  Moon, 
  Sun,
  Shield,
  BookOpen,
  GraduationCap,
  Settings as SettingsIcon,
  UploadCloud,
  ChevronDown
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { userName, currentUser, credits, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isDeveloper = currentUser?.email === 'bitanchakraborty90@gmail.com';
  const isAdmin = currentUser?.isAdmin || isDeveloper;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-sky-600 to-blue-700 dark:from-sky-400 dark:to-blue-500 bg-clip-text text-transparent">
              TexaNotes
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors hover:text-sky-600 dark:hover:text-sky-400 ${
                location.pathname === '/' ? 'text-sky-600 dark:text-sky-400 font-semibold' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/all-notes" 
              className={`text-sm font-medium transition-colors hover:text-sky-600 dark:hover:text-sky-400 ${
                location.pathname.startsWith('/all-notes') || location.pathname.startsWith('/notes') ? 'text-sky-600 dark:text-sky-400 font-semibold' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Notes
            </Link>
            <Link 
              to="/academics" 
              className={`text-sm font-medium transition-colors hover:text-sky-600 dark:hover:text-sky-400 ${
                location.pathname.startsWith('/academics') ? 'text-sky-600 dark:text-sky-400 font-semibold' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Academics
            </Link>
            <Link 
              to="/upload" 
              className={`text-sm font-medium transition-colors hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-1 ${
                location.pathname === '/upload' ? 'text-sky-600 dark:text-sky-400 font-semibold' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <UploadCloud className="w-4 h-4" /> Upload
            </Link>
            <Link 
              to="/settings" 
              className={`text-sm font-medium transition-colors hover:text-sky-600 dark:hover:text-sky-400 ${
                location.pathname === '/settings' ? 'text-sky-600 dark:text-sky-400 font-semibold' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Settings
            </Link>

            {isAdmin && (
              <Link 
                to="/admin" 
                className={`text-sm font-medium px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors flex items-center gap-1`}
              >
                <Shield className="w-3.5 h-3.5" /> Admin Panel
              </Link>
            )}
          </div>

          {/* Right Actions: Credits + Theme Toggle + User Profile */}
          <div className="flex items-center gap-3">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Credits Badge & Dropdown */}
            {userName && (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors text-xs sm:text-sm font-medium shadow-sm"
                >
                  <Coins className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span>{credits}</span>
                  <Plus className="w-3.5 h-3.5 text-amber-500 ml-0.5" />
                </button>

                {/* Dropdown Box */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="border-b border-slate-100 dark:border-slate-700/60 pb-2 mb-3">
                      <p className="text-xs text-slate-500 dark:text-slate-400">Logged in as</p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        @{currentUser?.userName || currentUser?.username || userName}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-600 dark:text-slate-300">Available Credits</span>
                        <span className="font-bold text-amber-600 dark:text-amber-400">{credits} 🪙</span>
                      </div>
                      <Link
                        to="/buy-credits"
                        onClick={() => setDropdownOpen(false)}
                        className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-medium text-xs shadow-md shadow-amber-500/20 transition-all mt-2"
                      >
                        <Plus className="w-3.5 h-3.5" /> Buy Credits
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Profile or Login Button */}
            {userName ? (
              <Link
                to="/profile"
                className="flex items-center gap-2 py-1.5 px-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                <div className="w-6 h-6 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-xs">
                  {(currentUser?.name || userName || 'U').charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:inline truncate max-w-[100px]">
                  {currentUser?.name || userName}
                </span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="py-1.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-medium text-sm transition-all shadow-md shadow-sky-600/20"
              >
                Login
              </Link>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg px-4 pt-3 pb-6 space-y-3">
          <Link
            to="/"
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Home
          </Link>
          <Link
            to="/all-notes"
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Notes
          </Link>
          <Link
            to="/academics"
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Academics
          </Link>
          <Link
            to="/upload"
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Upload Notes
          </Link>
          <Link
            to="/buy-credits"
            className="block px-3 py-2 rounded-lg text-base font-medium text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30"
          >
            Buy Credits
          </Link>
          <Link
            to="/settings"
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Settings
          </Link>

          {isAdmin && (
            <Link
              to="/admin"
              className="block px-3 py-2 rounded-lg text-base font-medium text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30"
            >
              Admin Dashboard
            </Link>
          )}

          {userName ? (
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <Link
                to="/profile"
                className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium"
              >
                <UserIcon className="w-4 h-4" /> Profile (@{userName})
              </Link>
              <button
                onClick={handleLogout}
                className="text-red-600 dark:text-red-400 text-sm font-medium flex items-center gap-1 hover:underline"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          ) : (
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex gap-2">
              <Link
                to="/login"
                className="flex-1 text-center py-2 rounded-xl bg-sky-600 text-white font-medium text-sm"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="flex-1 text-center py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium text-sm"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
