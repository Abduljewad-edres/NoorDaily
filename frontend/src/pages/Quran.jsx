import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  BookOpenText,
  Search,
  Play,
  Pause,
  Volume2,
  Bookmark,
  Share2,
  Copy,
  Check,
  ChevronLeft,
  Sliders,
  Sparkles,
  WifiOff
} from 'lucide-react';
import { quranSurahs } from '../features/quran/quranData';
import { db } from '../database/db';
import { shareOrDownloadCard } from '../utils/shareCard';

export const Quran = () => {
  const [searchParams] = useSearchParams();
  const initialSurahId = searchParams.get('surah');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [fontSize, setFontSize] = useState(26);
  const [showTranslation, setShowTranslation] = useState(true);
  const [showTransliteration, setShowTransliteration] = useState(true);
  const [bookmarkedAyahs, setBookmarkedAyahs] = useState(new Set());
  const [copiedId, setCopiedId] = useState(null);
  const [toast, setToast] = useState('');

  // Audio player state
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState('');

  useEffect(() => {
    db.bookmarks
      .where('contentType')
      .equals('quran')
      .toArray()
      .then((res) => setBookmarkedAyahs(new Set(res.map((b) => b.contentId))));
  }, []);

  useEffect(() => {
    if (initialSurahId) {
      const found = quranSurahs.find((s) => String(s.id) === String(initialSurahId));
      if (found) setSelectedSurah(found);
    }
  }, [initialSurahId]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [selectedSurah]);

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const toggleAudio = () => {
    setAudioError('');
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      if (!navigator.onLine) {
        setAudioError('Audio recitation requires internet connection. Offline text & translations work anytime.');
        return;
      }
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          setAudioError('Unable to stream audio right now. Offline text remains available.');
        });
    }
  };

  const toggleAyahBookmark = async (surah, ayah) => {
    const key = `${surah.id}:${ayah.n}`;
    const isSaved = bookmarkedAyahs.has(key);
    try {
      if (isSaved) {
        await db.bookmarks.where({ contentType: 'quran', contentId: key }).delete();
        setBookmarkedAyahs((prev) => {
          const next = new Set(prev);
          next.delete(key);
          return next;
        });
        showToastMsg('Ayah removed from favorites');
      } else {
        await db.bookmarks.add({
          contentType: 'quran',
          contentId: key,
          title: `Surah ${surah.name} (${surah.id}:${ayah.n})`,
          createdAt: new Date(),
          synced: 0
        });
        setBookmarkedAyahs((prev) => new Set(prev).add(key));
        showToastMsg('Ayah bookmarked!');
      }
    } catch (err) {
      console.log('Bookmark error:', err);
    }
  };

  const handleCopyAyah = (surah, ayah) => {
    navigator.clipboard.writeText(
      `${ayah.ar}\n\n"${ayah.en}"\n— Surah ${surah.name} (${surah.id}:${ayah.n})`
    );
    setCopiedId(`${surah.id}:${ayah.n}`);
    showToastMsg('Ayah copied!');
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleShareAyah = async (surah, ayah) => {
    const res = await shareOrDownloadCard(
      {
        badge: `Surah ${surah.name} • Ayah ${ayah.n}`,
        title: surah.arabicName,
        arabicText: ayah.ar,
        bodyText: ayah.en,
        reference: `Noble Quran ${surah.id}:${ayah.n}`
      },
      `noordaily-quran-${surah.id}-${ayah.n}.png`
    );
    if (res === 'downloaded') showToastMsg('Quran card image saved!');
  };

  const filteredSurahs = quranSurahs.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.arabicName.includes(searchQuery) ||
      s.englishMeaning.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // SURAH READER VIEW
  if (selectedSurah) {
    return (
      <div className="space-y-5">
        {toast && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#064E3B] text-amber-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-emerald-600">
            {toast}
          </div>
        )}

        {/* Reader Controls Top Bar */}
        <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => {
                setSelectedSurah(null);
                setIsPlaying(false);
              }}
              className="flex items-center gap-1.5 text-xs font-bold text-[#064E3B] dark:text-[#D4AF37] hover:underline"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>All Surahs</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setFontSize((f) => Math.max(20, f - 2))}
                className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs font-bold"
              >
                A-
              </button>
              <button
                onClick={() => setFontSize((f) => Math.min(40, f + 2))}
                className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs font-bold"
              >
                A+
              </button>
            </div>
          </div>

          {/* Surah Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#064E3B] to-[#0F766E] p-5 text-white text-center space-y-2">
            <h2 className="text-2xl font-serif font-bold text-[#D4AF37]" dir="rtl">
              {selectedSurah.arabicName}
            </h2>
            <p className="font-bold text-base">
              {selectedSurah.id}. {selectedSurah.name} — {selectedSurah.englishMeaning}
            </p>
            <p className="text-xs text-emerald-100/85 max-w-lg mx-auto">
              {selectedSurah.virtue}
            </p>

            {/* Audio Player Row */}
            {selectedSurah.audioUrl && (
              <div className="pt-2 flex flex-col items-center gap-2">
                <audio
                  ref={audioRef}
                  src={selectedSurah.audioUrl}
                  onEnded={() => setIsPlaying(false)}
                  onError={() => {
                    setIsPlaying(false);
                    setAudioError('Audio stream unavailable offline.');
                  }}
                />
                <button
                  onClick={toggleAudio}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold transition border border-white/20"
                >
                  {isPlaying ? <Pause className="w-4 h-4 text-amber-300" /> : <Play className="w-4 h-4 text-amber-300" />}
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isPlaying ? 'Pause Recitation (Alafasy)' : 'Listen Recitation (Mishary Alafasy)'}</span>
                </button>
                {audioError && (
                  <p className="text-[11px] text-amber-200 flex items-center gap-1">
                    <WifiOff className="w-3 h-3" /> {audioError}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Display Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowTransliteration(!showTransliteration)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                  showTransliteration
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-300'
                    : 'border-gray-200 dark:border-gray-700 text-gray-500'
                }`}
              >
                Transliteration
              </button>
              <button
                onClick={() => setShowTranslation(!showTranslation)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                  showTranslation
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-300'
                    : 'border-gray-200 dark:border-gray-700 text-gray-500'
                }`}
              >
                Translation
              </button>
            </div>
            <span className="text-[11px] text-gray-500 dark:text-gray-400">
              {selectedSurah.type} • {selectedSurah.ayahCount} Ayahs
            </span>
          </div>
        </div>

        {/* Bismillah Header (except Surah 1 where it's Ayah 1, and Surah 9) */}
        {selectedSurah.id !== 1 && selectedSurah.id !== 2 && (
          <div className="text-center py-3 font-serif text-xl text-[#064E3B] dark:text-[#D4AF37]" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
        )}

        {/* Ayahs List */}
        <div className="space-y-3">
          {selectedSurah.ayahs.map((ayah) => {
            const key = `${selectedSurah.id}:${ayah.n}`;
            const isSaved = bookmarkedAyahs.has(key);

            return (
              <div
                key={ayah.n}
                className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700/80 p-5 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
                  <span className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950 text-[#064E3B] dark:text-[#D4AF37] font-bold text-xs flex items-center justify-center border border-emerald-200 dark:border-emerald-800">
                    {ayah.n}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleShareAyah(selectedSurah, ayah)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-700 dark:hover:text-amber-300 transition"
                      title="Share Image Card"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleCopyAyah(selectedSurah, ayah)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition"
                      title="Copy Ayah"
                    >
                      {copiedId === key ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => toggleAyahBookmark(selectedSurah, ayah)}
                      className={`p-1.5 rounded-lg transition ${
                        isSaved
                          ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40'
                          : 'text-gray-400 hover:text-amber-500'
                      }`}
                      title="Bookmark Ayah"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p
                  style={{ fontSize: `${fontSize}px`, lineHeight: 1.95 }}
                  className="font-serif text-right text-gray-900 dark:text-gray-100"
                  dir="rtl"
                >
                  {ayah.ar}
                </p>

                {showTransliteration && (
                  <p className="text-xs italic text-emerald-800 dark:text-emerald-400">
                    {ayah.tr}
                  </p>
                )}

                {showTranslation && (
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {ayah.en}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // SURAH DIRECTORY VIEW
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] via-[#0F766E] to-[#043E2F] p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-1">
          <BookOpenText className="w-4 h-4" />
          <span>Essential Quran Companion</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          Daily Surahs & Juz 'Amma (Offline)
        </h2>
        <p className="text-xs text-emerald-100/85 mt-1 max-w-lg">
          Read Al-Fatihah, Surah Al-Mulk, Al-Kahf opening verses, and essential short Surahs with transliteration, translation, Ayah bookmarks, and audio recitation.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search Surah by name or meaning..."
          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm outline-none focus:ring-2 focus:ring-emerald-600/40"
        />
      </div>

      {/* Surahs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filteredSurahs.map((surah) => (
          <button
            key={surah.id}
            onClick={() => setSelectedSurah(surah)}
            className="text-left p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700/80 hover:border-emerald-500 hover:shadow-md transition flex items-center justify-between gap-3 group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-[#064E3B] dark:text-[#D4AF37] font-extrabold text-sm flex items-center justify-center shrink-0">
                {surah.id}
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-sm text-gray-900 dark:text-white group-hover:text-[#064E3B] dark:group-hover:text-[#D4AF37] truncate">
                  {surah.name}
                </h3>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                  {surah.englishMeaning} • {surah.ayahCount} Ayahs
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="font-serif text-base font-bold text-[#064E3B] dark:text-[#D4AF37] block" dir="rtl">
                {surah.arabicName}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-gray-400">
                {surah.type}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
