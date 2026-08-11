import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, Cloud, Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 text-white p-8 sm:p-14 shadow-2xl shadow-sky-500/10">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-sky-300/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-sky-100 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Study Smarter, Not Harder
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Your Thoughts, <br className="hidden sm:inline" />
            <span className="text-sky-200">Organized Efficiently.</span>
          </h1>
          <p className="text-base sm:text-lg text-sky-100 leading-relaxed max-w-2xl">
            The ultimate academic hub to jot down ideas, access class notes, track schedules, and structure your semester with ease. Access your notes anywhere, anytime.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/all-notes"
              className="px-6 py-3.5 rounded-xl bg-white text-sky-700 font-bold text-sm shadow-xl hover:bg-sky-50 transition-all flex items-center gap-2 group"
            >
              Explore Notes <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/academics"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm backdrop-blur-md transition-all flex items-center gap-2"
            >
              <GraduationCap className="w-4 h-4" /> Academics Hub
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Everything You Need For Your Studies
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            A comprehensive note management platform designed specifically for students and teachers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Quick Notes</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Capture lecture ideas and study summaries in seconds with crisp, categorized note previews.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Academics Hub</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Organize study materials, group lecture notes by semester, and view class routines effortlessly.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Cloud className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Cloud Sync & Verification</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Sync across devices seamlessly with secure token authorization and credit unlock system.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="rounded-2xl bg-slate-100 dark:bg-slate-800/60 p-8 sm:p-10 border border-slate-200 dark:border-slate-700 text-center max-w-4xl mx-auto space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
          Ready to supercharge your study workflow?
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Join TexaNotes today, upload your study materials, or unlock curated notes from instructors.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            to="/signup"
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-all"
          >
            Create Account
          </Link>
          <Link
            to="/all-notes"
            className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium text-sm transition-all"
          >
            Browse All Notes
          </Link>
        </div>
      </section>
    </div>
  );
};
