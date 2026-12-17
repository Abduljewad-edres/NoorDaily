import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Bookmark, 
  Trash2, 
  BookOpen, 
  BookOpenText,
  HeartHandshake, 
  Compass, 
  Lightbulb, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { db } from '../database/db';

export const Favorites = () => {
  const { t } = useTranslation();
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  const loadFavorites = async () => {
    try {
      const list = await db.bookmarks.orderBy('id').reverse().toArray();
      setFavorites(list);
    } catch (err) {
      console.log('Error loading favorites:', err);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemove = async (id) => {
    await db.bookmarks.delete(id);
    loadFavorites();
  };

  const getIcon = (type) => {
    switch (type) {
      case 'book': return BookOpen;
      case 'quran': return BookOpenText;
      case 'asma': return Sparkles;
      case 'adhkar': return HeartHandshake;
      case 'guide': return Compass;
      case 'tip': return Lightbulb;
      default: return Bookmark;
    }
  };

  const getTargetLink = (item) => {
    switch (item.contentType) {
      case 'book':
        const bookId = item.contentId.split('__')[0];
        return `/books?book=${bookId}`;
      case 'quran':
        const surahId = item.contentId.split(':')[0];
        return `/quran?surah=${surahId}`;
      case 'asma':
        return `/names`;
      case 'adhkar':
        return `/adhkar`;
      case 'guide':
        return `/guides`;
      case 'tip':
        return `/tips`;
      default:
        return '/';
    }
  };

  const filtered = favorites.filter((f) => activeTab === 'all' || f.contentType === activeTab);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-teal-800 to-emerald-900 p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Bookmark className="w-4 h-4" />
          <span>{t('nav.favorites')}</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          Your Saved Islamic Knowledge
        </h2>
        <p className="text-xs text-teal-100/80 mt-1 max-w-lg">
          Quick access to your favorite Adhkar, book chapters, visual guides, and reminders.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: 'all', label: 'All Items' },
          { id: 'quran', label: 'Quran' },
          { id: 'adhkar', label: 'Adhkar' },
          { id: 'book', label: 'Books' },
          { id: 'asma', label: '99 Names' },
          { id: 'guide', label: 'Guides' },
          { id: 'tip', label: 'Tips' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              activeTab === tab.id
                ? 'bg-[#064E3B] text-white shadow-xs'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 space-y-3">
          <Bookmark className="w-10 h-10 text-gray-300 mx-auto" />
          <h3 className="font-bold text-gray-700 dark:text-gray-300 text-sm">
            No favorites in this category
          </h3>
          <p className="text-xs text-gray-500">
            Bookmark Adhkar, books, visual guides, or tips to keep them handy here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const Icon = getIcon(item.contentType);
            return (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700/70 shadow-xs hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-[#064E3B] dark:text-[#D4AF37] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase font-bold text-gray-400">
                      {item.contentType}
                    </span>
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate">
                      {item.title}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to={getTargetLink(item)}
                    className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-emerald-50 text-gray-700 dark:text-gray-200 hover:text-[#064E3B] transition"
                    title="Open Item"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/40 text-gray-400 hover:text-red-600 transition"
                    title="Remove Favorite"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

