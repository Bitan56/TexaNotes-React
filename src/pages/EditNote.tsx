import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BACKEND_URL } from '../config';
import { Note } from '../types';
import { Edit3, ArrowLeft, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

export const EditNote: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    uploadedBy: '',
    teacher: '',
    subject: '',
    paperCode: '',
    semester: '',
    moduleNumber: '',
    paper: 'Theory'
  });

  const [currentFileUrl, setCurrentFileUrl] = useState<string | null>(null);
  const [newFile, setNewFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!id) {
      alert('No note ID provided.');
      navigate('/admin/manage-notes');
      return;
    }

    const fetchNote = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/notes/${id}`);
        if (!response.ok) throw new Error('Failed to load note details');

        const result = await response.json();
        const note: Note = result.data ? result.data : result;

        setFormData({
          name: note.name || '',
          uploadedBy: note.uploadedBy || '',
          teacher: note.teacher || '',
          subject: note.subject || '',
          paperCode: note.paperCode || '',
          semester: note.semester || '',
          moduleNumber: note.moduleNumber || '',
          paper: note.paper || 'Theory'
        });

        if (note.noteUrl) {
          let safeUrl = note.noteUrl;
          if (!safeUrl.endsWith('.pdf') && safeUrl.includes('/image/upload/')) {
            safeUrl = `${safeUrl}.pdf`;
          }
          setCurrentFileUrl(safeUrl);
        }
      } catch (err) {
        console.error(err);
        setStatusMsg({ type: 'error', text: 'Could not fetch note data.' });
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    setSubmitting(true);
    setStatusMsg(null);

    const data = new FormData();
    data.append('name', formData.name);
    data.append('uploadedBy', formData.uploadedBy);
    data.append('teacher', formData.teacher);
    data.append('subject', formData.subject);
    data.append('paperCode', formData.paperCode);
    data.append('semester', formData.semester);
    data.append('moduleNumber', formData.moduleNumber);
    data.append('paper', formData.paper);

    if (newFile) {
      data.append('file', newFile);
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/notes/update/${id}`, {
        method: 'PUT',
        body: data
      });

      if (response.ok) {
        setStatusMsg({ type: 'success', text: 'Note parameters updated successfully!' });
        setTimeout(() => {
          navigate('/admin/manage-notes');
        }, 1200);
      } else {
        const errorData = await response.json().catch(() => null);
        setStatusMsg({ type: 'error', text: errorData?.message || 'Failed to update note.' });
      }
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: 'error', text: 'Network error occurred while updating note.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="w-10 h-10 border-4 border-sky-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-500">Loading note parameters...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
      
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/admin/manage-notes')}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Edit3 className="w-6 h-6 text-sky-600 dark:text-sky-400" /> Edit Note Details
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Update title, teacher name, module, or replace attached PDF.
          </p>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`p-4 rounded-2xl border text-xs flex items-center gap-3 ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 text-emerald-700 dark:text-emerald-300'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 text-rose-700 dark:text-rose-300'
          }`}
        >
          {statusMsg.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <p>{statusMsg.text}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Note Title
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Uploaded By
            </label>
            <input
              type="text"
              name="uploadedBy"
              value={formData.uploadedBy}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Teacher / Instructor
            </label>
            <input
              type="text"
              name="teacher"
              value={formData.teacher}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Paper Code
            </label>
            <input
              type="text"
              name="paperCode"
              value={formData.paperCode}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Semester
            </label>
            <input
              type="text"
              name="semester"
              value={formData.semester}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Module No.
            </label>
            <input
              type="text"
              name="moduleNumber"
              value={formData.moduleNumber}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Paper Type
            </label>
            <select
              name="paper"
              value={formData.paper}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="Theory">Theory</option>
              <option value="Practical">Practical</option>
            </select>
          </div>
        </div>

        {/* Current & New File */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700 space-y-2">
          {currentFileUrl && (
            <p className="text-xs text-slate-500">
              Current File: <a href={currentFileUrl} target="_blank" rel="noopener noreferrer" className="text-sky-600 font-semibold hover:underline">View File PDF</a>
            </p>
          )}

          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Replace File PDF (Optional)
          </label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => {
              if (e.target.files?.[0]) setNewFile(e.target.files[0]);
            }}
            className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md shadow-sky-600/20 transition-all"
        >
          {submitting ? 'Updating Note...' : 'Update Note Details'}
        </button>

      </form>

    </div>
  );
};
