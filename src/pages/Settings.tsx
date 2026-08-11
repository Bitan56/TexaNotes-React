import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Settings as SettingsIcon, Moon, Sun, Trash2, User as UserIcon, Edit3, LogOut, ShieldCheck } from 'lucide-react';

export const Settings: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { userName, logout } = useAuth();
  const navigate = useNavigate();

  const [clearing, setClearing] = useState(false);

  const handleClearCache = async () => {
    if (confirm("Are you sure you want to clear the app cache? This will reset offline data and reload the application.")) {
      setClearing(true);
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map(key => caches.delete(key)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          for (let reg of regs) {
            await reg.unregister();
          }
        }
        alert("Cache cleared successfully!");
        window.location.reload();
      } catch (err) {
        console.error(err);
        alert("Failed to clear cache.");
      } finally {
        setClearing(false);
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
      
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-sky-600 dark:text-sky-400" /> App Settings
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Customize theme preferences, offline cache, and account management.
        </p>
      </div>

      {/* Appearance Section */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Appearance</h3>
        
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            {theme === 'dark' ? <Moon className="w-5 h-5 text-sky-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Dark Mode</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Switch between dark and light color themes</p>
            </div>
          </div>

          <button
            onClick={toggleTheme}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
              theme === 'dark' ? 'bg-sky-600' : 'bg-slate-300'
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                theme === 'dark' ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Storage Section */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Storage & Cache</h3>
        
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <Trash2 className="w-5 h-5 text-rose-500" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">App Cache & Offline Data</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Purge offline service worker cache and reload</p>
            </div>
          </div>

          <button
            onClick={handleClearCache}
            disabled={clearing}
            className="px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900 font-semibold text-xs hover:bg-rose-100 transition-colors"
          >
            {clearing ? 'Clearing...' : 'Clear Cache'}
          </button>
        </div>
      </div>

      {/* Account Management Section */}
      {userName && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Account</h3>

          <div className="space-y-2">
            <Link
              to="/profile"
              className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700/60 transition-colors text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              <UserIcon className="w-4 h-4 text-sky-500" /> View Profile
            </Link>

            <Link
              to="/edit-profile"
              className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700/60 transition-colors text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              <Edit3 className="w-4 h-4 text-indigo-500" /> Edit Profile
            </Link>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors text-sm font-semibold text-rose-600 dark:text-rose-400"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
