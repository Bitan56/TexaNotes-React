import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BACKEND_URL } from '../config';
import { User } from '../types';
import { Shield, ArrowLeft, UserCheck } from 'lucide-react';

export const AdminsList: React.FC = () => {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/users/getusers`);
        if (!response.ok) throw new Error('Failed to fetch users');
        const result = await response.json();
        const users: User[] = result.data ? result.data : result;
        const filtered = users.filter(u => u.isAdmin === true);
        setAdmins(filtered);
      } catch (err) {
        console.error(err);
        setError('Failed to load administrator accounts.');
      } finally {
        setLoading(false);
      }
    };

    fetchAdmins();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/admin')}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Shield className="w-6 h-6 text-amber-500" /> Administrators Directory
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Registered accounts with administrative permissions.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center space-y-3">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-500">Loading admin directory...</p>
        </div>
      ) : error ? (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 text-xs">
          {error}
        </div>
      ) : admins.length === 0 ? (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center text-xs text-slate-500">
          No administrators found in the system.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {admins.map(admin => {
            const initial = (admin.name || admin.userName || 'A').charAt(0).toUpperCase();
            return (
              <div
                key={admin._id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white font-extrabold text-xl flex items-center justify-center shadow-md shadow-amber-500/20">
                  {initial}
                </div>
                <div className="truncate">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                    {admin.name || 'Admin User'}
                  </h3>
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-medium truncate">
                    @{admin.userName || admin.username}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
