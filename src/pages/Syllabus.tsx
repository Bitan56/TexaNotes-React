import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowLeft, ExternalLink, FileText } from 'lucide-react';

export const Syllabus: React.FC = () => {
  const navigate = useNavigate();

  const syllabusList = [
    {
      id: 'sem3',
      semester: 'Semester 3',
      title: 'Official Academic Curriculum',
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
            <BookOpen className="w-6 h-6 text-indigo-600 dark:text-indigo-400" /> Academic Syllabus
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Official curriculum & subject outlines for each semester.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {syllabusList.map(item => (
          <div
            key={item.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
                {item.semester}
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 pt-1">{item.title}</h3>
            </div>

            <a
              href={item.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors shadow-sm"
            >
              View Syllabus PDF <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
