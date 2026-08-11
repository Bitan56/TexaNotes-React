import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BACKEND_URL } from '../config';
import { User } from '../types';
import { 
  User as UserIcon, 
  Mail, 
  Calendar, 
  ShieldCheck, 
  Edit3, 
  LogOut, 
  Coins,
  Shield,
  Code2,
  AlertCircle
} from 'lucide-react';

export const Profile: React.FC = () => {
  const { userName, logout, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userName) {
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/users/getusers`);
        if (!response.ok) throw new Error('Failed to fetch users');

        const result = await response.json();
        const users: User[] = result.data ? result.data : result;
        const found = users.find(u => u.userName === userName || u.username === userName);

        if (found) {
          setUserData(found);
        } else {
          setError(`Could not find profile details for @${userName}`);
        }
      } catch (err) {
        console.error(err);
        setError('Error connecting to backend server.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userName]);

  const handleLogout = () => {
    if (confirm('Are you sure you want to log out?')) {
      logout();
      navigate('/login');
    }
  };

  if (!userName) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <UserIcon className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">No user logged in</h2>
        <p className="text-xs text-slate-500">Please sign in to view your profile.</p>
        <Link
          to="/login"
          className="inline-block px-5 py-2.5 rounded-xl bg-sky-600 text-white font-semibold text-sm"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="w-10 h-10 border-4 border-sky-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-medium text-slate-500">Loading profile...</p>
      </div>
    );
  }

  if (error || !userData) {
    return (
      <div className="max-w-md mx-auto py-12 p-6 rounded-3xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-rose-700 dark:text-rose-300 text-sm flex items-center gap-3">
        <AlertCircle className="w-6 h-6 flex-shrink-0" />
        <p>{error || 'Profile not found.'}</p>
      </div>
    );
  }

  const isDeveloper = userData.email === 'bitanchakraborty90@gmail.com';
  const initial = (userData.name || userData.userName || 'U').charAt(0).toUpperCase();

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
      
      {/* Profile Card Header */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-md space-y-6">
        
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-extrabold text-3xl flex items-center justify-center shadow-lg shadow-sky-500/20">
            {initial}
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {userData.name || 'Anonymous User'}
            </h1>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
              @{userData.userName || userData.username}
            </p>

            {/* Badges */}
            <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-2">
              {isDeveloper ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold">
                  <Code2 className="w-3.5 h-3.5 text-purple-500" /> Developer
                </span>
              ) : userData.isAdmin ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-bold">
                  <Shield className="w-3.5 h-3.5 text-amber-500" /> Administrator
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 text-xs font-medium">
                  Student Member
                </span>
              )}

              {userData.isBlocked ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-bold">
                  Blocked
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                  Active
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-700/60">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
              <Mail className="w-3 h-3" /> Email Address
            </span>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
              {userData.email || 'N/A'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
              <Coins className="w-3 h-3 text-amber-500" /> Credit Balance
            </span>
            <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
              {userData.credits ?? 0} Credits
            </p>
          </div>

          {userData.createdAt && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Member Since
              </span>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                {new Date(userData.createdAt).toLocaleDateString()}
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <Link
            to="/edit-profile"
            className="flex-1 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2"
          >
            <Edit3 className="w-4 h-4" /> Edit Profile
          </Link>
          <button
            onClick={handleLogout}
            className="flex-1 py-3 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950/60 font-bold text-xs transition-colors flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

      </div>
    </div>
  );
};
