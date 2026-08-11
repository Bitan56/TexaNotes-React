import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BACKEND_URL } from '../config';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';

export const UploadNotes: React.FC = () => {
  const { userName } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    uploadedBy: userName || '',
    teacher: '',
    subject: '',
    paperCode: '',
    semester: '3',
    moduleNumber: '',
    paper: 'Theory',
    price: '5'
  });

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const maxSize = 2 * 1024 * 1024; // 2MB

      if (file.type !== 'application/pdf') {
        setFileError('Only PDF files are allowed.');
        setPdfFile(null);
      } else if (file.size > maxSize) {
        setFileError('File size exceeds 2MB. Please select a smaller PDF file.');
        setPdfFile(null);
      } else {
        setFileError(null);
        setPdfFile(file);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!pdfFile) {
      setFileError('Please select a valid PDF file under 2MB.');
      return;
    }

    setUploading(true);
    setStatusMsg(null);

    const data = new FormData();
    data.append('name', formData.name);
    data.append('uploadedBy', formData.uploadedBy || userName || 'Anonymous');
    data.append('teacher', formData.teacher);
    data.append('subject', formData.subject);
    data.append('paperCode', formData.paperCode);
    data.append('semester', formData.semester);
    data.append('moduleNumber', formData.moduleNumber);
    data.append('paper', formData.paper);
    data.append('price', formData.price);
    data.append('pdfFile', pdfFile);

    try {
      const response = await fetch(`${BACKEND_URL}/api/notes/uploadnotes`, {
        method: 'POST',
        body: data
      });

      if (response.ok) {
        setStatusMsg({ type: 'success', text: 'Notes uploaded successfully!' });
        setFormData({
          name: '',
          uploadedBy: userName || '',
          teacher: '',
          subject: '',
          paperCode: '',
          semester: '3',
          moduleNumber: '',
          paper: 'Theory',
          price: '5'
        });
        setPdfFile(null);
        setTimeout(() => {
          navigate('/all-notes');
        }, 1500);
      } else {
        const errorData = await response.json().catch(() => null);
        setStatusMsg({
          type: 'error',
          text: errorData?.message || 'Upload failed. Please try again.'
        });
      }
    } catch (err) {
      console.error(err);
      setStatusMsg({
        type: 'error',
        text: 'Network error. Please check if backend server is available.'
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
      
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <UploadCloud className="w-6 h-6 text-sky-600 dark:text-sky-400" /> Upload Study Material
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Share notes with classmates. PDFs only (max 2MB).
          </p>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`p-4 rounded-2xl border text-sm flex items-center gap-3 ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 text-emerald-700 dark:text-emerald-300'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 text-rose-700 dark:text-rose-300'
          }`}
        >
          {statusMsg.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <p>{statusMsg.text}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-5">
        
        {/* Title */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Note Title *
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="e.g. Data Structures & Algorithms Module 1"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {/* Uploader & Teacher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Uploaded By
            </label>
            <input
              type="text"
              name="uploadedBy"
              placeholder="Your Name"
              value={formData.uploadedBy}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Teacher / Instructor Name *
            </label>
            <input
              type="text"
              name="teacher"
              required
              placeholder="e.g. Dr. A. Sharma"
              value={formData.teacher}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Subject & Paper Code */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Subject Name *
            </label>
            <input
              type="text"
              name="subject"
              required
              placeholder="e.g. Computer Science"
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
              placeholder="e.g. CS-301"
              value={formData.paperCode}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Semester, Module, Paper Category & Price */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Semester
            </label>
            <select
              name="semester"
              value={formData.semester}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
                <option key={s} value={s}>Sem {s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Module No.
            </label>
            <input
              type="text"
              name="moduleNumber"
              placeholder="e.g. 1"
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

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Price (Credits)
            </label>
            <input
              type="number"
              name="price"
              min="0"
              value={formData.price}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* PDF File Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Attach PDF File * (Max 2MB)
          </label>
          <div className="p-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 text-center space-y-2">
            <input
              type="file"
              accept="application/pdf"
              id="pdfFile"
              onChange={handleFileChange}
              className="hidden"
            />
            <label htmlFor="pdfFile" className="cursor-pointer inline-flex flex-col items-center">
              <FileText className="w-8 h-8 text-sky-500 mb-1" />
              <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                {pdfFile ? pdfFile.name : 'Click to select PDF file'}
              </span>
              <span className="text-[11px] text-slate-400 mt-1">Maximum size 2MB</span>
            </label>
          </div>
          {fileError && <p className="text-xs text-rose-500 mt-1.5 font-medium">{fileError}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={uploading}
          className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2"
        >
          {uploading ? 'Uploading PDF...' : 'Submit & Upload Note'}
        </button>

      </form>
    </div>
  );
};
