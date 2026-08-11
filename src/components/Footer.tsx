import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-sky-600 flex items-center justify-center text-white">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="font-bold text-slate-900 dark:text-slate-100 text-base">TexaNotes</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">© 2026</span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-600 dark:text-slate-400">
            <Link to="/" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Home</Link>
            <Link to="/all-notes" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Notes</Link>
            <Link to="/academics" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Academics</Link>
            <Link to="/settings" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Settings</Link>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <span>Created with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>by Bitan Chakraborty</span>
          </div>

        </div>
      </div>
    </footer>
  );
};
