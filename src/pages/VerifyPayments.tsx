import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BACKEND_URL } from '../config';
import { CreditRequest } from '../types';
import { CreditCard, ArrowLeft, CheckCircle2, XCircle, Coins, Clock, User as UserIcon } from 'lucide-react';

export const VerifyPayments: React.FC = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState<CreditRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [actioningId, setActioningId] = useState<string | null>(null);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/credits/get-requests`);
      if (response.ok) {
        const result = await response.json();
        const list: CreditRequest[] = result.data ? result.data : result;
        setRequests(list);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleApprove = async (reqItem: CreditRequest) => {
    const credits = reqItem.creditsToAdd ?? reqItem.creditsRequested ?? 0;
    if (!confirm(`Approve payment of ₹${reqItem.amountPaid} for @${reqItem.userName} and add ${credits} credits?`)) {
      return;
    }

    setActioningId(reqItem._id);
    try {
      const response = await fetch(`${BACKEND_URL}/api/credits/verify-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: reqItem.userName,
          amountPaid: reqItem.amountPaid,
          creditsToAdd: credits,
          requestId: reqItem._id
        })
      });

      if (response.ok) {
        alert(`Payment verified! ${credits} credits added to @${reqItem.userName}.`);
        fetchRequests();
      } else {
        const errorData = await response.json().catch(() => null);
        alert(errorData?.message || 'Failed to verify payment.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error during payment verification.');
    } finally {
      setActioningId(null);
    }
  };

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
            <CreditCard className="w-6 h-6 text-purple-600 dark:text-purple-400" /> Payment Verification
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Developer panel to review incoming UPI payments and grant user credits.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center space-y-3">
          <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-500">Loading pending requests...</p>
        </div>
      ) : requests.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No Pending Payment Requests</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            All credit requests have been processed.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requests.map(item => {
            const rawDate = item.requestedAt || item.requestDate;
            const dateStr = rawDate 
              ? new Date(rawDate).toLocaleString() 
              : 'Recently';

            const credits = item.creditsToAdd ?? item.creditsRequested ?? 0;

            return (
              <div
                key={item._id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 font-bold text-[10px] uppercase tracking-wider">
                      Pending Request
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {dateStr}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 flex items-center gap-1"><UserIcon className="w-3.5 h-3.5" /> User:</span>
                      <span className="font-bold text-sky-600 dark:text-sky-400">@{item.userName}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Amount Paid:</span>
                      <span className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">₹{item.amountPaid}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Credits to Grant:</span>
                      <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                        <Coins className="w-3.5 h-3.5" /> +{credits}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleApprove(item)}
                  disabled={actioningId === item._id}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {actioningId === item._id ? 'Approving...' : 'Approve & Add Credits'}
                </button>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
