import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Lightbulb, 
  Copy, 
  Check, 
  Bookmark, 
  Share2, 
  Heart, 
  Sparkles,
  BookMarked
} from 'lucide-react';
import { tipsData } from '../features/tips/tipsData';
import { db } from '../database/db';
import { shareOrDownloadCard } from '../utils/shareCard';

export const Tips = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedId, setCopiedId] = useState(null);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [toastMessage, setToastMessage] = useState('');

  const categories = [
    { id: 'all', title: t('tips.categories.all') },
    { id: 'manners', title: t('tips.categories.manners') },
    { id: 'worship', title: t('tips.categories.worship') },
    { id: 'family', title: t('tips.categories.family') },
    { id: 'lifestyle', title: t('tips.categories.lifestyle') }
  ];

  useEffect(() => {
    db.bookmarks
      .where('contentType')
      .equals('tip')
      .toArray()
      .then((res) => setBookmarkedIds(new Set(res.map((b) => b.contentId))));
  }, []);

  const handleCopy = (tip) => {
    navigator.clipboard.writeText(`"${tip.arabicText}"\n\n"${tip.content}"\n\nReference: ${tip.reference}\n\nVia NoorDaily Companion`);
    setCopiedId(tip.id);
    showToast(t('tips.copied'));
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShareCard = async (tip) => {
    const res = await shareOrDownloadCard(
      {
        badge: 'NoorDaily Islamic Reminder',
        title: tip.title,
        arabicText: tip.arabicText,
        bodyText: tip.content,
        reference: tip.reference
      },
      `noordaily-${tip.id}.png`
    );
    if (res === 'downloaded') showToast('Reminder image card saved!');
  };

  const toggleBookmark = async (tip) => {
    const isSaved = bookmarkedIds.has(tip.id);
    try {
      if (isSaved) {
        await db.bookmarks.where({ contentType: 'tip', contentId: tip.id }).delete();
        setBookmarkedIds((prev) => {
          const next = new Set(prev);
          next.delete(tip.id);
          return next;
        });
        showToast('Removed from favorites');
      } else {
        await db.bookmarks.add({
          contentType: 'tip',
          contentId: tip.id,
          title: tip.title,
          createdAt: new Date(),
          synced: 0
        });
        setBookmarkedIds((prev) => new Set(prev).add(tip.id));
        showToast('Saved to favorites');
      }
    } catch (e) {
      console.log('Error bookmarking tip:', e);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2000);
  };

  const filteredTips = tipsData.filter(
    (item) => selectedCategory === 'all' || item.category === selectedCategory
  );

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#064E3B] text-amber-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-emerald-600 animate-in fade-in duration-150">
          {toastMessage}
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-700 via-amber-800 to-yellow-900 p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-amber-200 text-xs font-bold uppercase tracking-wider mb-1">
          <Lightbulb className="w-4 h-4" />
          <span>{t('tips.title')}</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          {t('tips.subtitle')}
        </h2>
        <p className="text-xs text-amber-100/80 mt-1 max-w-lg">
          Practical Islamic reminders, character building, and prophetic manners for everyday modern life.
        </p>
      </div>

      {/* Categories */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              selectedCategory === cat.id
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Tips List */}
      <div className="space-y-4">
        {filteredTips.map((tip) => {
          const isSaved = bookmarkedIds.has(tip.id);

          return (
            <div
              key={tip.id}
              className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 shadow-xs hover:shadow-md transition space-y-3"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-600">
                    <Sparkles className="w-3.5 h-3.5" />
                  </span>
                  <h3 className="font-bold text-sm text-gray-900 dark:text-white">
                    {tip.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleShareCard(tip)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-700 dark:hover:text-amber-300 transition"
                    title="Share Image Card"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleCopy(tip)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition"
                    title="Copy Reminder"
                  >
                    {copiedId === tip.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    onClick={() => toggleBookmark(tip)}
                    className={`p-1.5 rounded-lg transition ${
                      isSaved ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-gray-700'
                    }`}
                    title="Bookmark"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Arabic Quote */}
              <p
                dir="rtl"
                className="text-lg sm:text-xl font-serif text-[#064E3B] dark:text-[#D4AF37] leading-relaxed text-center py-1"
              >
                « {tip.arabicText} »
              </p>

              {/* Translation / Summary */}
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed text-center italic">
                "{tip.content}"
              </p>

              {/* Practical Advice Box */}
              <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40 text-xs">
                <span className="font-bold text-[#064E3B] dark:text-emerald-400 block mb-0.5">
                  Practical Application:
                </span>
                <p className="text-gray-600 dark:text-gray-300">
                  {tip.practicalAdvice}
                </p>
              </div>

              {/* Reference */}
              <div className="pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs text-gray-400">
                <span className="font-medium text-emerald-800 dark:text-emerald-400">
                  {tip.reference}
                </span>
                <span className="capitalize text-[11px] bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-md">
                  {tip.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

