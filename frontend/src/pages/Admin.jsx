import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  ShieldCheck, 
  BookOpen, 
  HeartHandshake, 
  Compass, 
  Lightbulb, 
  Plus, 
  Trash2, 
  Edit, 
  CheckCircle, 
  AlertCircle,
  Eye,
  Lock
} from 'lucide-react';
import { booksData } from '../features/books/booksData';
import { adhkarData } from '../features/adhkar/adhkarData';
import { visualGuides } from '../features/images/imagesData';
import { tipsData } from '../features/tips/tipsData';

export const Admin = () => {
  const { t } = useTranslation();
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminKey, setAdminKey] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  // Local state for managed items so admin can add/remove
  const [booksList, setBooksList] = useState(booksData);
  const [adhkarList, setAdhkarList] = useState(adhkarData);
  const [tipsList, setTipsList] = useState(tipsData);

  // New tip form state
  const [newTipTitle, setNewTipTitle] = useState('');
  const [newTipArabic, setNewTipArabic] = useState('');
  const [newTipContent, setNewTipContent] = useState('');
  const [newTipRef, setNewTipRef] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const handleAdminLogin = (e) => {
    e.preventDefault();
    // Default admin passcode for reviewing content
    if (adminKey === 'admin123' || adminKey === 'nooradmin') {
      setIsAdminAuth(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Invalid administrative credentials.');
    }
  };

  const handleDeleteBook = (id) => {
    if (window.confirm('Delete this book from the library?')) {
      setBooksList(booksList.filter((b) => b.id !== id));
    }
  };

  const handleDeleteAdhkar = (id) => {
    if (window.confirm('Delete this dhikr?')) {
      setAdhkarList(adhkarList.filter((a) => a.id !== id));
    }
  };

  const handleDeleteTip = (id) => {
    if (window.confirm('Delete this reminder?')) {
      setTipsList(tipsList.filter((tp) => tp.id !== id));
    }
  };

  const handleAddTip = (e) => {
    e.preventDefault();
    if (!newTipTitle || !newTipContent) return;

    const newTip = {
      id: 'tip-' + Date.now(),
      category: 'worship',
      title: newTipTitle,
      arabicText: newTipArabic || 'ذِكْرٌ وَتَذْكِير',
      content: newTipContent,
      reference: newTipRef || 'Islamic Tradition',
      practicalAdvice: 'Strive to practice this reminder daily.'
    };

    setTipsList([newTip, ...tipsList]);
    setShowAddModal(false);
    setNewTipTitle('');
    setNewTipArabic('');
    setNewTipContent('');
    setNewTipRef('');
  };

  if (!isAdminAuth) {
    return (
      <div className="max-w-md mx-auto py-12 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-3xl bg-[#064E3B] text-amber-300 flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Admin CMS Authentication
          </h2>
          <p className="text-xs text-gray-500">
            Authorized personnel only. Manage authentic Islamic books, adhkar, and visual guides.
          </p>
        </div>

        <form onSubmit={handleAdminLogin} className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 shadow-sm space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Admin Access Key
            </label>
            <input
              type="password"
              required
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Enter admin password (e.g. admin123)"
              className="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#064E3B] hover:bg-[#043E2F] text-white font-semibold text-xs shadow-md transition"
          >
            Access Admin Console
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-950 to-slate-900 p-6 text-white shadow-md flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Admin Control Panel</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Islamic Content Management
          </h2>
          <p className="text-xs text-gray-300 mt-1">
            Review, curate, and verify published Islamic material across the app.
          </p>
        </div>

        <button
          onClick={() => setIsAdminAuth(false)}
          className="px-4 py-2 rounded-xl bg-red-900/60 hover:bg-red-900 text-red-200 text-xs font-semibold"
        >
          Exit Admin
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Total Books</span>
          <p className="text-2xl font-extrabold text-[#064E3B] dark:text-[#D4AF37] mt-1">
            {booksList.length}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Adhkar Invocations</span>
          <p className="text-2xl font-extrabold text-teal-700 dark:text-teal-400 mt-1">
            {adhkarList.length}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Visual Guides</span>
          <p className="text-2xl font-extrabold text-amber-700 dark:text-amber-400 mt-1">
            {visualGuides.length}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Tips & Reminders</span>
          <p className="text-2xl font-extrabold text-blue-700 dark:text-blue-400 mt-1">
            {tipsList.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 pb-2">
        {['overview', 'books', 'adhkar', 'tips'].map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition ${
              activeTab === t
                ? 'bg-[#064E3B] text-white'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab: Overview / Books list */}
      {(activeTab === 'overview' || activeTab === 'books') && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-gray-900 dark:text-white">
              Published Islamic Books ({booksList.length})
            </h3>
          </div>

          <div className="space-y-2">
            {booksList.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
              >
                <div>
                  <h4 className="font-bold text-sm text-gray-900 dark:text-white font-serif" dir="rtl">
                    {b.title}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {b.author} • {b.chapters.length} Chapters • {b.category}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Published
                  </span>
                  <button
                    onClick={() => handleDeleteBook(b.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Adhkar */}
      {activeTab === 'adhkar' && (
        <div className="space-y-3">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white">
            Daily Adhkar Registry ({adhkarList.length})
          </h3>
          <div className="space-y-2">
            {adhkarList.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
              >
                <div className="max-w-md">
                  <h4 className="font-bold text-sm text-gray-900 dark:text-white">
                    {a.title}
                  </h4>
                  <p className="text-xs text-gray-500 truncate mt-0.5">
                    {a.reference} • Count: {a.repetitionCount}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Authentic
                  </span>
                  <button
                    onClick={() => handleDeleteAdhkar(a.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Tips */}
      {activeTab === 'tips' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-gray-900 dark:text-white">
              Islamic Tips & Reminders ({tipsList.length})
            </h3>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-3.5 py-1.5 rounded-xl bg-[#064E3B] text-white text-xs font-semibold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Tip</span>
            </button>
          </div>

          <div className="space-y-2">
            {tipsList.map((tp) => (
              <div
                key={tp.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
              >
                <div>
                  <h4 className="font-bold text-sm text-gray-900 dark:text-white">
                    {tp.title}
                  </h4>
                  <p className="text-xs text-gray-500 truncate mt-0.5">
                    {tp.reference} • {tp.category}
                  </p>
                </div>

                <button
                  onClick={() => handleDeleteTip(tp.id)}
                  className="p-1.5 text-gray-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Tip Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-2xl border border-gray-200 dark:border-gray-800 space-y-4">
            <h3 className="font-bold text-base text-gray-900 dark:text-white">
              Add New Islamic Reminder
            </h3>

            <form onSubmit={handleAddTip} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={newTipTitle}
                  onChange={(e) => setNewTipTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Arabic Text / Hadith
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={newTipArabic}
                  onChange={(e) => setNewTipArabic(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-serif"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Content / Translation
                </label>
                <textarea
                  rows={3}
                  required
                  value={newTipContent}
                  onChange={(e) => setNewTipContent(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Authentic Reference
                </label>
                <input
                  type="text"
                  required
                  value={newTipRef}
                  onChange={(e) => setNewTipRef(e.target.value)}
                  placeholder="e.g. Sahih al-Bukhari #1234"
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs text-gray-500 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#064E3B] text-white text-xs font-semibold"
                >
                  Publish Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

