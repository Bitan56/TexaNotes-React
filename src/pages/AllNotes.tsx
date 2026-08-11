import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Note } from '../types';
import { BACKEND_URL } from '../config';
import { 
  Search, 
  Filter, 
  SortAsc, 
  Lock, 
  Eye, 
  User as UserIcon, 
  Coins, 
  X, 
  BookOpen, 
  Calendar,
  Layers,
  Sparkles,
  AlertCircle,
  FileText
} from 'lucide-react';

export const AllNotes: React.FC = () => {
  const { currentUser, credits, refreshCredits, userName } = useAuth();
  const navigate = useNavigate();

  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filters & Sorting
  const [category, setCategory] = useState<'all' | 'theory' | 'practical'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('date-desc');

  // Purchase Modal State
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [buying, setBuying] = useState<boolean>(false);

  // Fetch Notes
  const fetchNotes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${BACKEND_URL}/api/notes/getnotes`);
      if (!response.ok) throw new Error('Failed to fetch notes from server.');
      const result = await response.json();
      const list: Note[] = result.data ? result.data : result;
      setNotes(list);
    } catch (err: any) {
      console.error(err);
      setError('Failed to load notes. Please check connection to backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Filter & Sort Logic
  const filteredNotes = useMemo(() => {
    let result = [...notes];

    // Category filter
    if (category === 'theory') {
      result = result.filter(n => n.paper && n.paper.toLowerCase() === 'theory');
    } else if (category === 'practical') {
      result = result.filter(n => n.paper && n.paper.toLowerCase() === 'practical');
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(n => 
        (n.name && n.name.toLowerCase().includes(q)) ||
        (n.teacher && n.teacher.toLowerCase().includes(q)) ||
        (n.subject && n.subject.toLowerCase().includes(q)) ||
        (n.paperCode && n.paperCode.toLowerCase().includes(q))
      );
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return new Date(b.uploadedOn || 0).getTime() - new Date(a.uploadedOn || 0).getTime();
        case 'date-asc':
          return new Date(a.uploadedOn || 0).getTime() - new Date(b.uploadedOn || 0).getTime();
        case 'name-asc':
          return (a.name || '').localeCompare(b.name || '');
        case 'name-desc':
          return (b.name || '').localeCompare(a.name || '');
        case 'subject-asc':
          return (a.subject || '').localeCompare(b.subject || '');
        case 'teacher-asc':
          return (a.teacher || '').localeCompare(b.teacher || '');
        default:
          return 0;
      }
    });

    return result;
  }, [notes, category, searchQuery, sortBy]);

  // Check if note is unlocked for current user
  const isUnlocked = (note: Note): boolean => {
    const price = note.price !== undefined ? note.price : 5;
    if (price === 0) return true; // Free for everyone

    if (!currentUser) return false;

    // Unlocked if user is uploader or purchased
    if (
      currentUser.userName === note.uploadedBy ||
      (currentUser.notes && currentUser.notes.includes(note._id))
    ) {
      return true;
    }

    return false;
  };

  // Open Purchase Modal
  const openPurchaseModal = (note: Note) => {
    if (!userName) {
      alert('You must be logged in to unlock notes.');
      navigate('/login');
      return;
    }
    setSelectedNote(note);
  };

  // Submit Purchase
  const handlePurchase = async () => {
    if (!selectedNote || !currentUser) return;
    const price = selectedNote.price !== undefined ? selectedNote.price : 5;

    if (credits < price) {
      alert('Insufficient credits! Please buy more credits.');
      setSelectedNote(null);
      navigate('/buy-credits');
      return;
    }

    setBuying(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/notes/purchase`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: currentUser.userName || currentUser.username,
          noteId: selectedNote._id
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert('Note unlocked successfully!');
        setSelectedNote(null);
        await refreshCredits();
        fetchNotes(); // Refresh notes list
      } else {
        alert(data.message || 'Failed to purchase note.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error occurred during purchase.');
    } finally {
      setBuying(false);
    }
  };

  return (
    <div className="space-y-8 py-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-sky-600 dark:text-sky-400" />
            Study Notes Explorer
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Browse theory & practical lecture notes, search by subject or instructor, and unlock study resources.
          </p>
        </div>

        <Link
          to="/upload"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm shadow-md shadow-sky-600/20 transition-all self-start md:self-auto"
        >
          <FileText className="w-4 h-4" /> Upload Note
        </Link>
      </div>

      {/* Controls Bar: Category Tabs, Search, Sort */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
        
        {/* Category Tabs */}
        <div className="lg:col-span-5 flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
          <button
            onClick={() => setCategory('all')}
            className={`flex-1 py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
              category === 'all'
                ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            All Notes
          </button>
          <button
            onClick={() => setCategory('theory')}
            className={`flex-1 py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
              category === 'theory'
                ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Theory
          </button>
          <button
            onClick={() => setCategory('practical')}
            className={`flex-1 py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
              category === 'practical'
                ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Practical
          </button>
        </div>

        {/* Search Field */}
        <div className="lg:col-span-4 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by title, subject, teacher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
          />
        </div>

        {/* Sort Dropdown */}
        <div className="lg:col-span-3 relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full py-2 px-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="name-asc">Title (A-Z)</option>
            <option value="name-desc">Title (Z-A)</option>
            <option value="subject-asc">Subject (A-Z)</option>
            <option value="teacher-asc">Teacher (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Notes Grid */}
      {loading ? (
        <div className="py-20 text-center space-y-3">
          <div className="w-10 h-10 border-4 border-sky-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Loading notes from server...</p>
        </div>
      ) : error ? (
        <div className="p-6 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 flex items-center gap-3">
          <AlertCircle className="w-6 h-6 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="py-16 text-center bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 space-y-3">
          <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No notes found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Try adjusting your search query or category filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => {
            const price = note.price !== undefined ? note.price : 5;
            const unlocked = isUnlocked(note);
            
            let safeUrl = note.noteUrl || '#';
            if (safeUrl !== '#' && !safeUrl.endsWith('.pdf') && safeUrl.includes('/image/upload/')) {
              safeUrl = `${safeUrl}.pdf`;
            }

            const dateStr = note.uploadedOn 
              ? new Date(note.uploadedOn).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
              : 'Unknown Date';

            return (
              <div
                key={note._id}
                className="flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-all space-y-4"
              >
                <div>
                  {/* Card Header: Badge & Date */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 text-xs font-semibold uppercase tracking-wider">
                      {note.paper || 'General'}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {dateStr}
                    </span>
                  </div>

                  {/* Note Title & Subject */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 line-clamp-2 leading-snug">
                    {note.name || 'Untitled Note'}
                  </h3>
                  <p className="text-xs font-medium text-sky-600 dark:text-sky-400 mt-1">
                    {note.subject || 'No Subject'} {note.paperCode ? `(${note.paperCode})` : ''}
                  </p>

                  {/* Meta Items Grid */}
                  <div className="grid grid-cols-3 gap-2 my-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 text-xs border border-slate-100 dark:border-slate-800">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Teacher</p>
                      <p className="font-semibold text-slate-700 dark:text-slate-300 truncate">{note.teacher || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Semester</p>
                      <p className="font-semibold text-slate-700 dark:text-slate-300 truncate">{note.semester || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Module</p>
                      <p className="font-semibold text-slate-700 dark:text-slate-300 truncate">{note.moduleNumber || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Footer: Uploader/Price & Action Button */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 truncate max-w-[120px]">
                      <UserIcon className="w-3.5 h-3.5" /> {note.uploadedBy || 'Anonymous'}
                    </p>
                    <p className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1 mt-0.5">
                      <Coins className="w-3.5 h-3.5" /> {price} Credits
                    </p>
                  </div>

                  {unlocked ? (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs shadow-md shadow-emerald-600/20 transition-all"
                    >
                      <Eye className="w-3.5 h-3.5" /> View PDF
                    </a>
                  ) : (
                    <button
                      onClick={() => openPurchaseModal(note)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-medium text-xs shadow-md shadow-amber-500/20 transition-all"
                    >
                      <Lock className="w-3.5 h-3.5" /> Unlock
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Unlock Confirmation Modal */}
      {selectedNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Lock className="w-5 h-5 text-amber-500" /> Unlock Note
              </h3>
              <button
                onClick={() => setSelectedNote(null)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Are you sure you want to unlock <strong className="text-slate-900 dark:text-slate-100">{selectedNote.name}</strong>?
              </p>

              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 space-y-2">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span>Note Cost:</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400">{selectedNote.price ?? 5} Credits</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span>Your Balance:</span>
                  <span className="font-bold text-slate-900 dark:text-slate-100">{credits} Credits</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setSelectedNote(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePurchase}
                disabled={buying}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
              >
                {buying ? 'Unlocking...' : 'Yes, Unlock'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
