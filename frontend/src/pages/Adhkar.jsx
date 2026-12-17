import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  HeartHandshake, 
  Bookmark, 
  Check, 
  RotateCcw, 
  Volume2, 
  Copy, 
  Share2, 
  Sparkles,
  Info
} from 'lucide-react';
import { adhkarCategories, adhkarData } from '../features/adhkar/adhkarData';
import { soundService } from '../utils/audioFeedback';
import { db } from '../database/db';
import { shareOrDownloadCard } from '../utils/shareCard';

export const Adhkar = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  const [activeCategory, setActiveCategory] = useState('morning');
  // Local state for counts of each dhikr item: { [id]: currentCount }
  const [counts, setCounts] = useState({});
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [toastMessage, setToastMessage] = useState('');

  // Load bookmarks from Dexie
  useEffect(() => {
    const loadBookmarks = async () => {
      try {
        const bookmarks = await db.bookmarks.where('contentType').equals('adhkar').toArray();
        setBookmarkedIds(new Set(bookmarks.map((b) => b.contentId)));
      } catch (err) {
        console.log('Bookmarks load:', err);
      }
    };
    loadBookmarks();
  }, []);

  const handleItemTap = (item) => {
    const current = counts[item.id] || 0;
    const max = item.repetitionCount || 1;

    if (current < max) {
      soundService.playClick();
      if (navigator.vibrate) navigator.vibrate(25);

      const next = current + 1;
      setCounts((prev) => ({ ...prev, [item.id]: next }));

      if (next === max) {
        soundService.playSuccess();
        if (navigator.vibrate) navigator.vibrate([40, 30, 80]);
      }
    }
  };

  const handleResetItem = (id, e) => {
    e.stopPropagation();
    setCounts((prev) => ({ ...prev, [id]: 0 }));
  };

  const toggleBookmark = async (item, e) => {
    e.stopPropagation();
    const isSaved = bookmarkedIds.has(item.id);

    try {
      if (isSaved) {
        await db.bookmarks.where({ contentType: 'adhkar', contentId: item.id }).delete();
        setBookmarkedIds((prev) => {
          const next = new Set(prev);
          next.delete(item.id);
          return next;
        });
        showToast('Removed from favorites');
      } else {
        await db.bookmarks.add({
          contentType: 'adhkar',
          contentId: item.id,
          title: item.title,
          createdAt: new Date(),
          synced: 0
        });
        setBookmarkedIds((prev) => new Set(prev).add(item.id));
        showToast('Saved to favorites');
      }
    } catch (err) {
      console.log('Error bookmarking:', err);
    }
  };

  const handleCopy = (item, e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${item.arabicText}\n\n${item.transliteration}\n\n${item.reference}`);
    showToast('Dhikr copied to clipboard');
  };

  const handleShareCard = async (item, e) => {
    e.stopPropagation();
    const translationText = item.translations[currentLang] || item.translations.en;
    const res = await shareOrDownloadCard(
      {
        badge: 'Daily Adhkar',
        title: item.title,
        arabicText: item.arabicText,
        bodyText: translationText,
        reference: item.reference
      },
      `noordaily-adhkar-${item.id}.png`
    );
    if (res === 'downloaded') showToast('Adhkar card image saved!');
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2000);
  };

  // Filter Adhkar by category
  const filteredAdhkar = adhkarData.filter((a) => a.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#064E3B] text-amber-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-emerald-600 animate-in fade-in duration-150">
          {toastMessage}
        </div>
      )}

      {/* Hero Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] via-[#0F766E] to-[#043E2F] p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-1">
          <HeartHandshake className="w-4 h-4" />
          <span>{t('adhkar.title')}</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          {t('adhkar.subtitle')}
        </h2>
        <p className="text-xs text-emerald-100/80 mt-1 max-w-lg">
          Protect yourself and remember Allah with authentic words revealed in the Quran and narrated in the Sunnah.
        </p>
      </div>

      {/* Category Pills Slider */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {adhkarCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
              activeCategory === cat.id
                ? 'bg-[#064E3B] text-white shadow-sm'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
            }`}
          >
            <span>{cat.title}</span>
            <span className="text-[10px] opacity-70 font-normal">({cat.arabicTitle})</span>
          </button>
        ))}
      </div>

      {/* Adhkar Items List */}
      <div className="space-y-4">
        {filteredAdhkar.map((item) => {
          const count = counts[item.id] || 0;
          const max = item.repetitionCount || 1;
          const isCompleted = count >= max;
          const isSaved = bookmarkedIds.has(item.id);
          const translationText = item.translations[currentLang] || item.translations.en;

          return (
            <div
              key={item.id}
              onClick={() => handleItemTap(item)}
              className={`rounded-3xl p-5 border transition cursor-pointer select-none relative overflow-hidden ${
                isCompleted
                  ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-xs hover:border-[#064E3B]'
              }`}
            >
              {/* Header: Title, Repetition Badge, Actions */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/60 text-[#064E3B] dark:text-emerald-300 text-xs font-bold">
                    {count} / {max} {t('adhkar.repetition')}
                  </span>
                  <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">
                    {item.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={(e) => handleShareCard(item, e)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-700 dark:hover:text-amber-300 transition"
                    title="Share Image Card"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => handleCopy(item, e)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition"
                    title="Copy text"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => toggleBookmark(item, e)}
                    className={`p-1.5 rounded-lg transition ${
                      isSaved ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-gray-600'
                    }`}
                    title="Bookmark"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                  {count > 0 && (
                    <button
                      onClick={(e) => handleResetItem(item.id, e)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 transition"
                      title="Reset counter"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Arabic Text */}
              <p
                dir="rtl"
                className="text-xl sm:text-2xl font-serif text-[#064E3B] dark:text-[#D4AF37] leading-loose text-center py-2"
              >
                {item.arabicText}
              </p>

              {/* Transliteration */}
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 italic mt-3 text-center">
                "{item.transliteration}"
              </p>

              {/* Translation */}
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 text-center leading-relaxed">
                {translationText}
              </p>

              {/* Reference Footer & Tap Progress Bar */}
              <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-[11px] text-gray-400">
                <span className="font-medium text-emerald-800 dark:text-emerald-400">
                  {item.reference}
                </span>
                <span className="font-bold text-[#064E3B] dark:text-[#D4AF37]">
                  {isCompleted ? '✓ Completed' : 'Tap card to count'}
                </span>
              </div>

              {/* Bottom Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-100 dark:bg-gray-700">
                <div
                  className="h-full bg-[#D4AF37] transition-all duration-150"
                  style={{ width: `${(count / max) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

