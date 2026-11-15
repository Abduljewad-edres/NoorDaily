import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Sparkles, 
  CircleDot, 
  BookOpen, 
  HeartHandshake, 
  Compass, 
  Lightbulb, 
  Copy, 
  Check, 
  ChevronRight,
  ArrowRight,
  Bookmark
} from 'lucide-react';
import { defaultDhikrList } from '../features/tasbih/tasbihData';
import { tipsData } from '../features/tips/tipsData';
import { booksData } from '../features/books/booksData';
import { db } from '../database/db';

export const Home = () => {
  const { t } = useTranslation();
  const [copiedTip, setCopiedTip] = useState(false);
  const [todayCounts, setTodayCounts] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);

  // Pick a featured reminder of the day
  const dailyTip = tipsData[0];

  useEffect(() => {
    // Load local stats from Dexie IndexedDB
    const loadStats = async () => {
      try {
        const sessions = await db.tasbihSessions.toArray();
        const total = sessions.reduce((acc, curr) => acc + (curr.count || 0), 0);
        setTodayCounts(total);

        const favs = await db.bookmarks.count();
        setFavoriteCount(favs);
      } catch (err) {
        console.log('Dexie stats load:', err);
      }
    };
    loadStats();
  }, []);

  const handleCopyTip = () => {
    navigator.clipboard.writeText(`"${dailyTip.content}" - ${dailyTip.reference}`);
    setCopiedTip(true);
    setTimeout(() => setCopiedTip(false), 2000);
  };

  const quickNav = [
    {
      to: '/tasbih',
      label: t('nav.tasbih'),
      desc: 'Count your daily Dhikr',
      icon: CircleDot,
      color: 'from-emerald-700 to-emerald-900',
      badge: 'Offline'
    },
    {
      to: '/adhkar',
      label: t('nav.adhkar'),
      desc: 'Morning & evening invocations',
      icon: HeartHandshake,
      color: 'from-teal-700 to-teal-900',
      badge: 'Authentic'
    },
    {
      to: '/books',
      label: t('nav.books'),
      desc: 'Arabic classical library',
      icon: BookOpen,
      color: 'from-emerald-800 to-teal-900',
      badge: 'RTL Reader'
    },
    {
      to: '/guides',
      label: t('nav.images'),
      desc: 'Visual Salah & Wudu guides',
      icon: Compass,
      color: 'from-amber-700 to-yellow-800',
      badge: 'Step-by-step'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Hero Welcome Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#064E3B] via-[#043E2F] to-[#022C22] p-6 text-white shadow-xl border border-emerald-800/40">
        <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-amber-400/10 via-transparent to-transparent -mr-16 -mt-16 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <img
              src="/logo.png"
              alt="NoorDaily"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover shadow-md border-2 border-amber-400/50 shrink-0"
            />
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-800/80 border border-emerald-600/40 text-xs text-amber-300 font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('home.welcome')}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                {t('home.guestGreeting')}
              </h2>
              <p className="text-emerald-100/80 text-xs sm:text-sm max-w-md">
                Strengthen your connection with Allah through remembrance, authentic knowledge, and beneficial Islamic routines.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-emerald-950/60 p-4 rounded-2xl border border-emerald-800/50 backdrop-blur-xs">
            <div className="text-center px-2">
              <span className="block text-2xl font-extrabold text-[#D4AF37]">
                {todayCounts}
              </span>
              <span className="text-[11px] text-emerald-200 uppercase tracking-wider">
                Total Tasbih
              </span>
            </div>
            <div className="w-px h-8 bg-emerald-800" />
            <div className="text-center px-2">
              <span className="block text-2xl font-extrabold text-amber-200">
                {favoriteCount}
              </span>
              <span className="text-[11px] text-emerald-200 uppercase tracking-wider">
                Favorites
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Reminder Card */}
      <section className="rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-sm border border-gray-100 dark:border-gray-700/60">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-[#064E3B] dark:text-[#D4AF37]">
            <Lightbulb className="w-5 h-5" />
            <h3 className="font-bold text-sm tracking-wide uppercase">
              {t('home.dailyReminder')}
            </h3>
          </div>
          <button
            onClick={handleCopyTip}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition"
          >
            {copiedTip ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedTip ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <p className="text-lg font-medium text-gray-900 dark:text-gray-100 leading-relaxed font-serif text-center my-3 text-emerald-950 dark:text-emerald-100" dir="rtl">
          « {dailyTip.arabicText} »
        </p>
        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed text-center italic">
          "{dailyTip.content}"
        </p>
        <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-700/60">
          <span className="font-medium text-[#064E3B] dark:text-emerald-400">{dailyTip.reference}</span>
          <Link to="/tips" className="text-xs font-semibold hover:underline flex items-center gap-1">
            More reminders <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Quick Access Modules Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-gray-900 dark:text-white">
            {t('home.quickActions')}
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickNav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${item.color} p-4 text-white shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 group`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-xl bg-white/10 backdrop-blur-xs group-hover:scale-110 transition">
                    <Icon className="w-5 h-5 text-amber-300" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/15">
                    {item.badge}
                  </span>
                </div>
                <h4 className="font-bold text-base">{item.label}</h4>
                <p className="text-xs text-white/75 mt-0.5 leading-snug">
                  {item.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Dhikr Tap Widget */}
      <section className="rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-800/80 p-5 border border-emerald-100 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider">
              {t('home.todayDhikr')}
            </span>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white font-serif" dir="rtl">
              {defaultDhikrList[0].arabic}
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              {defaultDhikrList[0].transliteration} • {defaultDhikrList[0].translation}
            </p>
          </div>

          <Link
            to="/tasbih"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#064E3B] hover:bg-[#043E2F] text-white font-semibold text-sm shadow-md transition"
          >
            <CircleDot className="w-4 h-4 text-[#D4AF37]" />
            <span>Open Digital Tasbih</span>
          </Link>
        </div>
      </section>

      {/* Books Highlight */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-gray-900 dark:text-white">
            {t('home.exploreBooks')}
          </h3>
          <Link to="/books" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1">
            View All ({booksData.length}) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {booksData.slice(0, 3).map((book) => (
            <Link
              key={book.id}
              to={`/books?book=${book.id}`}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 hover:shadow-md transition"
            >
              <div className="w-12 h-16 rounded-lg bg-emerald-900 shrink-0 overflow-hidden shadow-sm flex items-center justify-center text-[#D4AF37]">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate" dir="rtl">
                  {book.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                  {book.author}
                </p>
                <span className="inline-block text-[10px] mt-1 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full font-medium">
                  {book.chapters.length} Chapters
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

