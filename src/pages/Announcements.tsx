import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Megaphone, ArrowLeft, Bell, Calendar } from 'lucide-react';

export const Announcements: React.FC = () => {
  const navigate = useNavigate();

  const announcements = [
    {
      id: 1,
      title: 'Semester 3 Exam Schedule Notice',
      date: 'Aug 10, 2026',
      content: 'The upcoming mid-term examinations for Semester 3 are scheduled to begin next month. Please refer to the syllabus tab for subject modules.'
    },
    {
      id: 2,
      title: 'New Study Notes Uploaded',
      date: 'Aug 05, 2026',
      content: 'Fresh theory and practical notes for Data Structures and Computer Networks have been uploaded to the Notes Explorer.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/academics')}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-amber-500" /> Department Announcements
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Official notices, examination updates, and event alerts.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {announcements.map(item => (
          <div
            key={item.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                <Bell className="w-3.5 h-3.5" /> Notice
              </span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {item.date}</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
