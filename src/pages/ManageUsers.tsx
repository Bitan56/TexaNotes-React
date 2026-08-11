import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BACKEND_URL } from '../config';
import { User } from '../types';
import { Users, ArrowLeft, Search, ShieldAlert, CheckCircle2, Ban } from 'lucide-react';

export const ManageUsers: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/users/getusers`);
      if (response.ok) {
        const result = await response.json();
        const list: User[] = result.data ? result.data : result;
        setUsers(list);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleBlockStatus = async (userNameToToggle: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    const actionText = newStatus ? 'BLOCK' : 'UNBLOCK';

    if (!confirm(`Are you sure you want to ${actionText} the user @${userNameToToggle}?`)) {
      return;
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/users/block/${userNameToToggle}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isBlocked: newStatus })
      });

      if (response.ok) {
        fetchUsers();
      } else {
        const errorData = await response.json().catch(() => null);
        alert(errorData?.message || `Failed to update status for @${userNameToToggle}`);
      }
    } catch (err) {
      console.error(err);
      alert('Network error while toggling block status.');
    }
  };

  const filteredUsers = users.filter(u => {
    const name = u.name || '';
    const uname = u.userName || u.username || '';
    const email = u.email || '';
    const q = search.toLowerCase();
    return name.toLowerCase().includes(q) || uname.toLowerCase().includes(q) || email.toLowerCase().includes(q);
  });

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin')}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Users className="w-6 h-6 text-sky-600 dark:text-sky-400" /> Manage Users
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              View user accounts and manage active / blocked status.
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center space-y-3">
          <div className="w-10 h-10 border-4 border-sky-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-500">Loading user table...</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-700 text-slate-500 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Username</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400">
                      No user accounts found matching query.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map(user => {
                    const uname = user.userName || user.username || 'unknown';
                    const isBlocked = user.isBlocked === true;
                    return (
                      <tr key={user._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                        <td className="p-4 font-bold text-slate-900 dark:text-slate-100">
                          {user.name || 'N/A'}
                        </td>
                        <td className="p-4 font-medium text-sky-600 dark:text-sky-400">
                          @{uname}
                        </td>
                        <td className="p-4 text-slate-600 dark:text-slate-300">
                          {user.email || 'N/A'}
                        </td>
                        <td className="p-4">
                          {isBlocked ? (
                            <span className="px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900 font-bold">
                              Blocked
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 font-semibold">
                              Active
                            </span>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => toggleBlockStatus(uname, isBlocked)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                              isBlocked
                                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                : 'bg-rose-600 hover:bg-rose-700 text-white'
                            }`}
                          >
                            {isBlocked ? 'Unblock' : 'Block User'}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
