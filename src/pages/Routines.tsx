import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ArrowLeft, ExternalLink, Clock } from 'lucide-react';

export const Routines: React.FC = () => {
  const navigate = useNavigate();

  const routinesList = [
    {
      id: 'sem3',
      title: 'Semester 3 Routine',
      subtitle: 'Daily Class Timetable & Lab Hours',
      updated: '2026 Academic Session',
      pdfUrl: '/assets/sem3 syllabus.pdf'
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
            <Calendar className="w-6 h-6 text-sky-600 dark:text-sky-400" /> Class Routines
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            View daily class schedules and timetables.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {routinesList.map(item => (
          <div
            key={item.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-400">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {item.updated}</span>
                <span className="px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 font-semibold text-[10px]">Active</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{item.subtitle}</p>
            </div>

            <a
              href={item.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs transition-colors shadow-sm"
            >
              View Routine PDF <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
