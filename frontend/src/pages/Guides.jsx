import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Compass, 
  Maximize2, 
  ZoomIn, 
  ZoomOut, 
  Bookmark, 
  Share2, 
  X, 
  Check, 
  Sparkles,
  Layers
} from 'lucide-react';
import { visualGuides } from '../features/images/imagesData';
import { db } from '../database/db';
import { GuideIllustration } from '../components/common/GuideIllustration';

export const Guides = () => {
  const { t } = useTranslation();
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [toastMessage, setToastMessage] = useState('');

  // Load bookmarks
  useEffect(() => {
    db.bookmarks
      .where('contentType')
      .equals('guide')
      .toArray()
      .then((res) => setBookmarkedIds(new Set(res.map((b) => b.contentId))));
  }, []);

  const openFullscreen = (guide) => {
    setSelectedGuide(guide);
    setZoomLevel(1);
  };

  const closeFullscreen = () => {
    setSelectedGuide(null);
    setZoomLevel(1);
  };

  const toggleBookmark = async (guide, e) => {
    if (e) e.stopPropagation();
    const isSaved = bookmarkedIds.has(guide.id);

    try {
      if (isSaved) {
        await db.bookmarks.where({ contentType: 'guide', contentId: guide.id }).delete();
        setBookmarkedIds((prev) => {
          const next = new Set(prev);
          next.delete(guide.id);
          return next;
        });
        showToast('Removed from favorites');
      } else {
        await db.bookmarks.add({
          contentType: 'guide',
          contentId: guide.id,
          title: guide.title,
          createdAt: new Date(),
          synced: 0
        });
        setBookmarkedIds((prev) => new Set(prev).add(guide.id));
        showToast('Guide saved to favorites');
      }
    } catch (err) {
      console.log('Bookmark error:', err);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#064E3B] text-amber-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-emerald-600 animate-in fade-in duration-150">
          {toastMessage}
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0F766E] to-[#064E3B] p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-1">
          <Compass className="w-4 h-4" />
          <span>{t('images.title')}</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          {t('images.subtitle')}
        </h2>
        <p className="text-xs text-emerald-100/80 mt-1 max-w-lg">
          Clear visual step-by-step guidance for essential Islamic worship acts like Wudu and Salah, designed for seamless offline access.
        </p>
      </div>

      {/* Visual Guides Cards */}
      <div className="space-y-6">
        {visualGuides.map((guide) => {
          const isSaved = bookmarkedIds.has(guide.id);

          return (
            <div
              key={guide.id}
              className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700/80 overflow-hidden shadow-sm"
            >
              {/* Guide Header */}
              <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2.5 rounded-2xl bg-emerald-50 dark:bg-gray-700">
                    {guide.svgBadge}
                  </span>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                      {guide.title}
                    </h3>
                    <p className="text-xs font-serif text-[#064E3B] dark:text-[#D4AF37] font-semibold" dir="rtl">
                      {guide.arabicTitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleBookmark(guide)}
                    className={`p-2 rounded-xl border transition ${
                      isSaved
                        ? 'bg-amber-100 border-amber-300 text-amber-800'
                        : 'border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-gray-50'
                    }`}
                    title="Bookmark"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => openFullscreen(guide)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#064E3B] hover:bg-[#043E2F] text-white text-xs font-semibold shadow-xs transition"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{t('images.viewFullscreen')}</span>
                  </button>
                </div>
              </div>

              {/* Steps Visual Grid */}
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {guide.steps.map((st) => (
                  <div
                    key={st.step}
                    className="rounded-2xl p-4 bg-gray-50 dark:bg-gray-700/40 border border-gray-100 dark:border-gray-700/60 flex flex-col justify-between hover:shadow-md transition-shadow"
                  >
                    <div>
                      {/* Visual Posture/Action Illustration */}
                      <GuideIllustration
                        guideId={guide.id}
                        step={st.step}
                        className="w-full h-36 rounded-xl overflow-hidden mb-3 shadow-xs border border-gray-200/50 dark:border-gray-600/40"
                      />

                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-lg bg-[#064E3B] text-white text-xs font-bold flex items-center justify-center shrink-0">
                          {st.step}
                        </div>
                        <h4 className="font-bold text-xs text-gray-900 dark:text-gray-100 line-clamp-1">
                          {st.title}
                        </h4>
                      </div>

                      <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Source */}
              <div className="px-5 py-3 bg-gray-50/70 dark:bg-gray-800/80 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>Reference: {guide.source}</span>
                <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {guide.steps.length} Steps
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen / Zoom Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col items-center justify-between p-4 animate-in fade-in">
          {/* Top Bar */}
          <div className="w-full max-w-4xl flex items-center justify-between text-white py-2 border-b border-gray-800">
            <div>
              <h3 className="font-bold text-base leading-tight">
                {selectedGuide.title}
              </h3>
              <p className="text-xs text-amber-300 font-serif" dir="rtl">
                {selectedGuide.arabicTitle}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.2))}
                className="p-2 rounded-xl bg-gray-800 text-white hover:bg-gray-700"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs text-gray-300">{Math.round(zoomLevel * 100)}%</span>
              <button
                onClick={() => setZoomLevel((z) => Math.min(2.0, z + 0.2))}
                className="p-2 rounded-xl bg-gray-800 text-white hover:bg-gray-700"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={closeFullscreen}
                className="p-2 rounded-xl bg-red-800 text-white hover:bg-red-700 ml-2"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Steps Viewer with Zoom */}
          <div className="flex-1 w-full max-w-4xl overflow-y-auto p-4 flex items-center justify-center">
            <div
              style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center' }}
              className="w-full transition-transform duration-150 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {selectedGuide.steps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-2xl p-5 bg-gray-900 border border-gray-800 text-white shadow-xl flex flex-col justify-between"
                >
                  <GuideIllustration
                    guideId={selectedGuide.id}
                    step={st.step}
                    className="w-full h-52 rounded-xl overflow-hidden mb-4 shadow-md border border-gray-700/60"
                  />
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-emerald-950 font-extrabold flex items-center justify-center shrink-0">
                        {st.step}
                      </div>
                      <h4 className="font-bold text-base text-amber-200">
                        {st.title}
                      </h4>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

