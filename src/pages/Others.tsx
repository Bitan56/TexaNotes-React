import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Folder, ArrowLeft, FileText, Info } from 'lucide-react';

export const Others: React.FC = () => {
  const navigate = useNavigate();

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
            <Folder className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Academic Resources
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Forms, guidelines, and supplementary learning materials.
          </p>
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-3">
        <Info className="w-10 h-10 text-emerald-500 mx-auto" />
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Additional Materials</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Additional forms and project templates will be published here by the department instructors.
        </p>
      </div>
    </div>
  );
};
