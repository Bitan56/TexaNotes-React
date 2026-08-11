import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BACKEND_URL } from '../config';
import { Note } from '../types';
import { BookOpen, ArrowLeft, Eye, Edit3, Trash2 } from 'lucide-react';

export const ManageNotes: React.FC = () => {
  const navigate = useNavigate();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/notes/getnotes`);
      if (response.ok) {
        const result = await response.json();
        const list: Note[] = result.data ? result.data : result;
        setNotes(list);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/admin')}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-600 dark:text-indigo-400" /> Manage Uploaded Notes
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Review and edit study material parameters across all modules.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center space-y-3">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-500">Loading notes table...</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-700 text-slate-500 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="p-4">Note Title</th>
                  <th className="p-4">Paper</th>
                  <th className="p-4">Teacher</th>
                  <th className="p-4">Uploader</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
                {notes.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400">
                      No uploaded notes found.
                    </td>
                  </tr>
                ) : (
                  notes.map(note => {
                    let safeUrl = note.noteUrl || '#';
                    if (safeUrl !== '#' && !safeUrl.endsWith('.pdf') && safeUrl.includes('/image/upload/')) {
                      safeUrl = `${safeUrl}.pdf`;
                    }
                    return (
                      <tr key={note._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                        <td className="p-4 font-bold text-slate-900 dark:text-slate-100">
                          {note.name || 'Untitled'}
                        </td>
                        <td className="p-4 text-slate-600 dark:text-slate-300">
                          {note.paper || 'N/A'}
                        </td>
                        <td className="p-4 text-slate-600 dark:text-slate-300">
                          {note.teacher || 'Unknown'}
                        </td>
                        <td className="p-4 text-sky-600 dark:text-sky-400 font-medium">
                          @{note.uploadedBy || 'Anonymous'}
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium text-xs hover:bg-slate-200 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" /> View
                          </a>
                          <Link
                            to={`/admin/edit-note/${note._id}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-medium text-xs transition-colors shadow-sm"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Edit
                          </Link>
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
