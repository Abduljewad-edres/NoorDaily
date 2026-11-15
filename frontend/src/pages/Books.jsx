import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  BookOpen, 
  Search, 
  Bookmark, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Sliders, 
  Share2, 
  Sparkles,
  Download
} from 'lucide-react';
import { booksData, bookCategories } from '../features/books/booksData';
import { db } from '../database/db';

export const Books = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const initialBookId = searchParams.get('book');

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBook, setActiveBook] = useState(null);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [fontSize, setFontSize] = useState(20); // Default comfortable Arabic font size
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Check if initial book URL query parameter exists
  useEffect(() => {
    if (initialBookId) {
      const found = booksData.find((b) => b.id === initialBookId);
      if (found) {
        openBook(found);
      }
    }
  }, [initialBookId]);

  const openBook = async (book) => {
    setActiveBook(book);

    // Retrieve saved reading progress from Dexie
    try {
      const saved = await db.readingProgress.where('bookId').equals(book.id).first();
      if (saved && saved.chapterId) {
        const idx = book.chapters.findIndex((c) => c.id === saved.chapterId);
        if (idx !== -1) setActiveChapterIndex(idx);
      } else {
        setActiveChapterIndex(0);
      }
    } catch (err) {
      setActiveChapterIndex(0);
    }
  };

  const closeReader = () => {
    setActiveBook(null);
  };

  // Check bookmark status on chapter change
  useEffect(() => {
    if (!activeBook) return;
    const currentChapter = activeBook.chapters[activeChapterIndex];
    if (!currentChapter) return;

    db.bookmarks
      .where({ contentType: 'book', contentId: `${activeBook.id}__${currentChapter.id}` })
      .first()
      .then((res) => setIsBookmarked(!!res));
  }, [activeBook, activeChapterIndex]);

  // Save reading progress when chapter changes
  const handleChapterChange = async (index) => {
    setActiveChapterIndex(index);
    if (!activeBook) return;

    const chapter = activeBook.chapters[index];
    try {
      const existing = await db.readingProgress.where('bookId').equals(activeBook.id).first();
      if (existing) {
        await db.readingProgress.update(existing.id, {
          chapterId: chapter.id,
          lastPosition: index,
          updatedAt: new Date()
        });
      } else {
        await db.readingProgress.add({
          bookId: activeBook.id,
          chapterId: chapter.id,
          lastPosition: index,
          updatedAt: new Date(),
          synced: 0
        });
      }
    } catch (e) {
      console.log('Progress save:', e);
    }
  };

  const toggleBookmark = async () => {
    if (!activeBook) return;
    const chapter = activeBook.chapters[activeChapterIndex];
    const bookmarkKey = `${activeBook.id}__${chapter.id}`;

    try {
      if (isBookmarked) {
        await db.bookmarks
          .where({ contentType: 'book', contentId: bookmarkKey })
          .delete();
        setIsBookmarked(false);
        showToast('Bookmark removed');
      } else {
        await db.bookmarks.add({
          contentType: 'book',
          contentId: bookmarkKey,
          title: `${activeBook.title} - ${chapter.title}`,
          createdAt: new Date(),
          synced: 0
        });
        setIsBookmarked(true);
        showToast('Chapter bookmarked offline');
      }
    } catch (e) {
      console.log('Bookmark error:', e);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  // Filter books
  const filteredBooks = booksData.filter((b) => {
    const matchesCat = selectedCategory === 'all' || b.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.englishTitle.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#064E3B] text-amber-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-emerald-600 animate-in fade-in duration-150">
          {toastMessage}
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] to-[#0F766E] p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-1">
          <BookOpen className="w-4 h-4" />
          <span>{t('books.title')}</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          {t('books.subtitle')}
        </h2>
        <p className="text-xs text-emerald-100/80 mt-1 max-w-lg">
          Read foundational Islamic books and matn in clear Arabic typography with chapter navigation, offline reading, and bookmarking.
        </p>
      </div>

      {/* Search and Category Filter */}
      <div className="space-y-3">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-3.5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('books.search')}
            className="w-full pl-10 rtl:pr-10 rtl:pl-3 pr-4 py-2.5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
          />
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {bookCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-[#064E3B] text-white shadow-xs'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="group rounded-3xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            {/* Book Header / Cover preview */}
            <div className="p-5 pb-3">
              <div className="w-full h-44 rounded-2xl overflow-hidden mb-3.5 shadow-sm bg-gradient-to-br from-emerald-950 to-teal-950 flex items-center justify-center relative">
                {book.coverImage ? (
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                ) : (
                  <BookOpen className="w-12 h-12 text-[#D4AF37]" />
                )}
                <span className="absolute bottom-2.5 right-2.5 bg-[#064E3B]/90 backdrop-blur-xs text-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-md border border-emerald-700/50">
                  Arabic Text
                </span>
              </div>

              <h3 className="font-bold text-lg text-gray-900 dark:text-white leading-snug font-serif" dir="rtl">
                {book.title}
              </h3>
              <p className="text-xs text-emerald-800 dark:text-emerald-400 font-medium mt-0.5">
                {book.englishTitle}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
                {book.author}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 line-clamp-2 leading-relaxed">
                {book.description}
              </p>
            </div>

            {/* Read Button */}
            <div className="p-5 pt-0">
              <button
                onClick={() => openBook(book)}
                className="w-full py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#043E2F] text-white text-xs font-semibold shadow-xs flex items-center justify-center gap-2 transition"
              >
                <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                <span>{t('books.readNow')}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* In-App Reader Modal */}
      {activeBook && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in">
          <div className="w-full max-w-3xl h-[92vh] bg-[#F8FAF5] dark:bg-[#111827] rounded-3xl shadow-2xl flex flex-col border border-gray-200 dark:border-gray-800 overflow-hidden">
            {/* Reader Header */}
            <div className="bg-[#064E3B] text-white px-5 py-3.5 flex items-center justify-between border-b border-emerald-800/40">
              <div className="min-w-0 flex items-center gap-3">
                <button
                  onClick={closeReader}
                  className="p-1.5 rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-white transition"
                  title="Close reader"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="truncate">
                  <h3 className="font-bold text-sm leading-tight truncate text-white" dir="rtl">
                    {activeBook.title}
                  </h3>
                  <p className="text-[11px] text-amber-200/90 truncate">
                    {activeBook.author}
                  </p>
                </div>
              </div>

              {/* Reader Action Icons */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Font Size controls */}
                <div className="flex items-center bg-emerald-800/80 rounded-lg p-1 text-xs">
                  <button
                    onClick={() => setFontSize(Math.max(16, fontSize - 2))}
                    className="px-2 py-0.5 hover:bg-emerald-700 rounded text-amber-200 font-bold"
                    title="Smaller font"
                  >
                    A-
                  </button>
                  <span className="px-1 text-[10px] text-emerald-200">{fontSize}px</span>
                  <button
                    onClick={() => setFontSize(Math.min(32, fontSize + 2))}
                    className="px-2 py-0.5 hover:bg-emerald-700 rounded text-amber-200 font-bold"
                    title="Larger font"
                  >
                    A+
                  </button>
                </div>

                {/* Bookmark Chapter */}
                <button
                  onClick={toggleBookmark}
                  className={`p-2 rounded-lg border transition ${
                    isBookmarked
                      ? 'bg-amber-400 text-emerald-950 border-amber-300 font-bold'
                      : 'bg-emerald-800/80 text-white border-emerald-700/50 hover:bg-emerald-700'
                  }`}
                  title="Bookmark chapter"
                >
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chapter Navigation Tabs */}
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none">
              {activeBook.chapters.map((chap, idx) => (
                <button
                  key={chap.id}
                  onClick={() => handleChapterChange(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                    activeChapterIndex === idx
                      ? 'bg-[#064E3B] text-white shadow-xs'
                      : 'bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                  }`}
                  dir="rtl"
                >
                  {chap.title}
                </button>
              ))}
            </div>

            {/* Reader Text Area - Native Arabic RTL */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              <div className="max-w-2xl mx-auto">
                <div className="text-center pb-4 border-b border-emerald-900/10 dark:border-emerald-500/10">
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                    الفصل {activeChapterIndex + 1} من {activeBook.chapters.length}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#064E3B] dark:text-[#D4AF37] font-serif mt-1" dir="rtl">
                    {activeBook.chapters[activeChapterIndex].title}
                  </h2>
                </div>

                <article
                  dir="rtl"
                  style={{ fontSize: `${fontSize}px`, lineHeight: '2.1' }}
                  className="font-serif text-gray-900 dark:text-gray-100 whitespace-pre-line tracking-wide mt-6 leading-relaxed select-text"
                >
                  {activeBook.chapters[activeChapterIndex].content}
                </article>
              </div>
            </div>

            {/* Reader Footer Chapter Switcher */}
            <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-5 py-3 flex items-center justify-between">
              <button
                disabled={activeChapterIndex === 0}
                onClick={() => handleChapterChange(activeChapterIndex - 1)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-300 disabled:opacity-30 hover:bg-gray-50"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>السابق</span>
              </button>

              <span className="text-xs text-gray-400">
                {activeChapterIndex + 1} / {activeBook.chapters.length}
              </span>

              <button
                disabled={activeChapterIndex === activeBook.chapters.length - 1}
                onClick={() => handleChapterChange(activeChapterIndex + 1)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#064E3B] text-white text-xs font-semibold disabled:opacity-30 hover:bg-[#043E2F]"
              >
                <span>التالي</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

