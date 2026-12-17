import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Search,
  Layers,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Share2,
  Bookmark,
  Shuffle
} from 'lucide-react';
import { asmaUlHusna } from '../features/names/asmaData';
import { db } from '../database/db';
import { shareOrDownloadCard } from '../utils/shareCard';

export const AsmaUlHusna = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState('grid'); // 'grid' | 'flashcards'
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [toast, setToast] = useState('');

  useEffect(() => {
    db.bookmarks
      .where('contentType')
      .equals('asma')
      .toArray()
      .then((res) => setBookmarkedIds(new Set(res.map((b) => b.contentId))));
  }, []);

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  };

  const toggleBookmark = async (item, e) => {
    if (e) e.stopPropagation();
    const key = String(item.number);
    const isSaved = bookmarkedIds.has(key);
    try {
      if (isSaved) {
        await db.bookmarks.where({ contentType: 'asma', contentId: key }).delete();
        setBookmarkedIds((prev) => {
          const next = new Set(prev);
          next.delete(key);
          return next;
        });
        showToastMsg('Removed from favorites');
      } else {
        await db.bookmarks.add({
          contentType: 'asma',
          contentId: key,
          title: `${item.transliteration} (${item.arabic}) - ${item.meaning}`,
          createdAt: new Date(),
          synced: 0
        });
        setBookmarkedIds((prev) => new Set(prev).add(key));
        showToastMsg('Name saved to favorites');
      }
    } catch (err) {
      console.log('Bookmark error:', err);
    }
  };

  const handleShare = async (item, e) => {
    if (e) e.stopPropagation();
    const res = await shareOrDownloadCard(
      {
        badge: `Asma’ul Husna • #${item.number}`,
        title: `${item.transliteration} — ${item.meaning}`,
        arabicText: item.arabic,
        bodyText: item.desc,
        reference: 'The 99 Beautiful Names of Allah'
      },
      `noordaily-name-${item.number}.png`
    );
    if (res === 'downloaded') showToastMsg('Name card saved!');
  };

  const filtered = asmaUlHusna.filter(
    (item) =>
      item.transliteration.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.arabic.includes(searchQuery) ||
      String(item.number) === searchQuery.trim()
  );

  const currentCard = asmaUlHusna[cardIndex];

  const nextCard = () => {
    setFlipped(false);
    setCardIndex((prev) => (prev + 1) % asmaUlHusna.length);
  };

  const prevCard = () => {
    setFlipped(false);
    setCardIndex((prev) => (prev - 1 + asmaUlHusna.length) % asmaUlHusna.length);
  };

  const randomCard = () => {
    setFlipped(false);
    setCardIndex(Math.floor(Math.random() * asmaUlHusna.length));
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#064E3B] text-amber-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-emerald-600">
          {toast}
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] via-[#0F766E] to-[#022C22] p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-1">
          <Sparkles className="w-4 h-4" />
          <span>Asma’ul Husna</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          The 99 Beautiful Names of Allah
        </h2>
        <p className="text-xs text-emerald-100/85 mt-1 max-w-xl">
          "Allah has ninety-nine names; whoever memorizes and comprehends them will enter Paradise." (Sahih al-Bukhari & Muslim)
        </p>

        {/* Mode Switcher */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => setMode('grid')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              mode === 'grid'
                ? 'bg-[#D4AF37] text-emerald-950 shadow'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            Browse All 99
          </button>
          <button
            onClick={() => setMode('flashcards')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
              mode === 'flashcards'
                ? 'bg-[#D4AF37] text-emerald-950 shadow'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Flashcard Study Mode</span>
          </button>
        </div>
      </div>

      {mode === 'flashcards' ? (
        <div className="max-w-md mx-auto space-y-5">
          {/* Progress */}
          <div className="flex items-center justify-between text-xs font-semibold text-gray-500 dark:text-gray-400">
            <span>Card {currentCard.number} of 99</span>
            <button
              onClick={randomCard}
              className="flex items-center gap-1 text-[#064E3B] dark:text-[#D4AF37] hover:underline"
            >
              <Shuffle className="w-3.5 h-3.5" /> Random Name
            </button>
          </div>

          {/* Interactive Flashcard */}
          <div
            onClick={() => setFlipped(!flipped)}
            className="cursor-pointer min-h-[280px] rounded-3xl bg-gradient-to-br from-[#064E3B] to-[#022C22] border-2 border-[#D4AF37]/60 p-8 text-white shadow-xl flex flex-col items-center justify-center text-center space-y-4 select-none transition transform active:scale-98"
          >
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-amber-300">
              #{currentCard.number}
            </span>

            {!flipped ? (
              <>
                <h3 className="text-5xl font-serif font-bold text-[#D4AF37] py-2" dir="rtl">
                  {currentCard.arabic}
                </h3>
                <p className="text-lg font-bold tracking-wide">{currentCard.transliteration}</p>
                <span className="text-[11px] text-emerald-200/75 flex items-center gap-1 pt-2">
                  <RotateCw className="w-3 h-3" /> Tap card to reveal meaning
                </span>
              </>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-[#D4AF37]">{currentCard.meaning}</h3>
                <p className="text-sm text-emerald-100 leading-relaxed">{currentCard.desc}</p>
                <span className="text-[11px] text-emerald-200/75 flex items-center gap-1 pt-2">
                  <RotateCw className="w-3 h-3" /> Tap to flip back
                </span>
              </>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={prevCard}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-bold text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <button
              onClick={nextCard}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-[#064E3B] text-white font-bold text-sm hover:bg-[#043E2F] shadow-md transition"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Arabic, transliteration, meaning, or number (1-99)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm outline-none focus:ring-2 focus:ring-emerald-600/40"
            />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filtered.map((item) => {
              const isSaved = bookmarkedIds.has(String(item.number));
              return (
                <div
                  key={item.number}
                  className="rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700/80 p-4 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-[#064E3B] dark:text-[#D4AF37] text-xs font-extrabold flex items-center justify-center border border-emerald-200 dark:border-emerald-800">
                      {item.number}
                    </span>

                    <span className="font-serif text-3xl font-bold text-[#064E3B] dark:text-[#D4AF37]" dir="rtl">
                      {item.arabic}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => handleShare(item, e)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-700 dark:hover:text-amber-300 transition"
                        title="Share Card"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => toggleBookmark(item, e)}
                        className={`p-1.5 rounded-lg transition ${
                          isSaved ? 'text-amber-500' : 'text-gray-400 hover:text-amber-500'
                        }`}
                        title="Bookmark Name"
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white">
                      {item.transliteration}{' '}
                      <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                        — {item.meaning}
                      </span>
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
