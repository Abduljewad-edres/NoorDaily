import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  FileText, 
  Plus, 
  Search, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  Calendar, 
  Sparkles,
  Tag
} from 'lucide-react';
import { db } from '../database/db';

export const Notes = () => {
  const { t } = useTranslation();
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('reflection');
  const [toastMessage, setToastMessage] = useState('');

  const loadNotes = async () => {
    try {
      const list = await db.notes.orderBy('updatedAt').reverse().toArray();
      setNotes(list);
    } catch (e) {
      console.log('Error loading notes:', e);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleOpenNew = () => {
    setEditingNote(null);
    setTitle('');
    setContent('');
    setCategory('reflection');
    setIsEditorOpen(true);
  };

  const handleOpenEdit = (note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category || 'reflection');
    setIsEditorOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;

    try {
      if (editingNote) {
        await db.notes.update(editingNote.id, {
          title: title.trim(),
          content: content.trim(),
          category,
          updatedAt: new Date(),
          synced: 0
        });
        showToast('Note updated locally');
      } else {
        await db.notes.add({
          title: title.trim(),
          content: content.trim(),
          category,
          createdAt: new Date(),
          updatedAt: new Date(),
          synced: 0
        });
        showToast('Note saved locally');
      }
      setIsEditorOpen(false);
      loadNotes();
    } catch (err) {
      console.log('Save note error:', err);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Delete this note?')) {
      await db.notes.delete(id);
      showToast('Note deleted');
      loadNotes();
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2000);
  };

  const filteredNotes = notes.filter((n) => {
    const q = searchQuery.toLowerCase().trim();
    return !q || n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#064E3B] text-amber-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-emerald-600 animate-in fade-in duration-150">
          {toastMessage}
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] to-[#043E2F] p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-1">
            <FileText className="w-4 h-4" />
            <span>{t('notes.title')}</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            {t('notes.subtitle')}
          </h2>
          <p className="text-xs text-emerald-100/80 mt-1 max-w-md">
            Save your personal reflections, benefits from lectures, and spiritual goals. Stored privately on your device.
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#D4AF37] text-[#064E3B] font-bold text-xs shadow-md hover:bg-amber-400 transition shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t('notes.addNote')}</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-3.5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('notes.search')}
          className="w-full pl-10 rtl:pr-10 rtl:pl-3 pr-4 py-2.5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
        />
      </div>

      {/* Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="text-center py-12 rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-[#064E3B] dark:text-[#D4AF37] flex items-center justify-center mx-auto">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-gray-800 dark:text-gray-200 text-sm">
            {t('notes.empty')}
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            {t('notes.offlineNotice')}
          </p>
          <button
            onClick={handleOpenNew}
            className="px-4 py-2 rounded-xl bg-[#064E3B] text-white text-xs font-semibold shadow-xs inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create First Note</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              onClick={() => handleOpenEdit(note)}
              className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 shadow-xs hover:shadow-md transition cursor-pointer flex flex-col justify-between space-y-3 group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#064E3B] dark:text-emerald-300 border border-emerald-100 dark:border-emerald-800">
                    {note.category || 'Note'}
                  </span>
                  <button
                    onClick={(e) => handleDelete(note.id, e)}
                    className="p-1 rounded-lg text-gray-400 hover:text-red-600 transition"
                    title="Delete Note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h3 className="font-bold text-base text-gray-900 dark:text-white leading-snug group-hover:text-[#064E3B] dark:group-hover:text-[#D4AF37] transition">
                  {note.title || 'Untitled Note'}
                </h3>

                <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 line-clamp-3 leading-relaxed whitespace-pre-line">
                  {note.content}
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-[11px] text-gray-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(note.updatedAt).toLocaleDateString()}
                </span>
                <span className="font-medium text-[#064E3B] dark:text-emerald-400 text-[10px]">
                  Offline Saved
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Editor Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-2xl border border-gray-200 dark:border-gray-800 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-base text-gray-900 dark:text-white">
                {editingNote ? t('notes.editNote') : t('notes.addNote')}
              </h3>
              <button
                onClick={() => setIsEditorOpen(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Lessons on Sincerity (Ikhlas)"
                  className="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                >
                  <option value="reflection">Spiritual Reflection</option>
                  <option value="book_note">Book Note</option>
                  <option value="goal">Islamic Habit / Goal</option>
                  <option value="khutbah">Friday Khutbah / Lesson</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Note Content
                </label>
                <textarea
                  rows={6}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your reflection, benefit, or notes here..."
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B] resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#064E3B] text-white text-xs font-semibold shadow-sm hover:bg-[#043E2F] flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{t('notes.save')}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

