import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Sparkles,
  CircleDot,
  BookOpen,
  BookOpenText,
  HeartHandshake,
  Compass,
  Lightbulb,
  Copy,
  Check,
  ChevronRight,
  ArrowRight,
  Clock,
  MapPin,
  Flame,
  CalendarDays,
  BrainCircuit,
  Calculator,
  Share2,
  CheckCircle2,
  Circle
} from 'lucide-react';
import { defaultDhikrList } from '../features/tasbih/tasbihData';
import { tipsData } from '../features/tips/tipsData';
import { booksData } from '../features/books/booksData';
import { db } from '../database/db';
import {
  DEFAULT_LOCATION,
  getSavedPrayerSettings,
  calculatePrayerSchedule,
  formatPrayerTime,
  formatCountdown
} from '../utils/prayerTimes';
import { shareOrDownloadCard } from '../utils/shareCard';

const HABIT_ITEMS = [
  { key: 'fajr', label: 'Fajr' },
  { key: 'dhuhr', label: 'Dhuhr' },
  { key: 'asr', label: 'Asr' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isha', label: 'Isha' },
  { key: 'adhkar', label: 'Adhkar' },
  { key: 'quran', label: 'Quran' },
  { key: 'tasbih', label: 'Tasbih' }
];

function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const Home = () => {
  const { t } = useTranslation();
  const [copiedTip, setCopiedTip] = useState(false);
  const [todayCounts, setTodayCounts] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [recentRead, setRecentRead] = useState(null);
  const [toast, setToast] = useState('');

  // Prayer Times state
  const [prayerSettings, setPrayerSettings] = useState({
    location: DEFAULT_LOCATION,
    method: 'MuslimWorldLeague',
    madhab: 'shafi'
  });
  const [now, setNow] = useState(new Date());

  // Habit Tracker state
  const [todayHabits, setTodayHabits] = useState({});
  const [streakDays, setStreakDays] = useState(0);

  // Rotate Daily Tip automatically based on day of year
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);
  const dailyTip = tipsData[dayOfYear % tipsData.length];
  const isFriday = now.getDay() === 5;

  const computeStreak = async () => {
    try {
      const logs = await db.habitLogs.toArray();
      const map = new Map(logs.map((l) => [l.date, l.completed || {}]));
      let streak = 0;
      for (let i = 0; i < 60; i++) {
        const dt = new Date();
        dt.setDate(dt.getDate() - i);
        const key = getTodayKey(dt);
        const comp = map.get(key);
        const count = comp ? Object.values(comp).filter(Boolean).length : 0;
        if (count > 0) {
          streak += 1;
        } else if (i > 0) {
          break;
        }
      }
      setStreakDays(streak);
    } catch (err) {
      console.log('Streak load:', err);
    }
  };

  useEffect(() => {
    getSavedPrayerSettings().then((saved) => setPrayerSettings(saved));

    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const sessions = await db.tasbihSessions.toArray();
        const total = sessions.reduce((acc, curr) => acc + (curr.count || 0), 0);
        setTodayCounts(total);

        const favs = await db.bookmarks.count();
        setFavoriteCount(favs);

        // Load latest reading progress
        const progressList = await db.readingProgress.toArray();
        if (progressList.length > 0) {
          progressList.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
          const latest = progressList[0];
          const book = booksData.find((b) => b.id === latest.bookId);
          if (book) {
            const ch = book.chapters.find((c) => c.id === latest.chapterId) || book.chapters[0];
            setRecentRead({ book, chapter: ch });
          }
        }

        // Load today's habit tracker log
        const todayKey = getTodayKey();
        const existingHabit = await db.habitLogs.get(todayKey);
        if (existingHabit?.completed) {
          setTodayHabits(existingHabit.completed);
        }
        await computeStreak();
      } catch (err) {
        console.log('Dexie stats load:', err);
      }
    };
    loadStats();
  }, []);

  const toggleHabit = async (habitKey) => {
    const next = { ...todayHabits, [habitKey]: !todayHabits[habitKey] };
    setTodayHabits(next);
    const todayKey = getTodayKey();
    try {
      await db.habitLogs.put({
        date: todayKey,
        completed: next,
        updatedAt: new Date()
      });
      await computeStreak();
    } catch (err) {
      console.log('Habit save:', err);
    }
  };

  const handleCopyTip = () => {
    navigator.clipboard.writeText(`"${dailyTip.arabicText}"\n\n"${dailyTip.content}" - ${dailyTip.reference}`);
    setCopiedTip(true);
    setTimeout(() => setCopiedTip(false), 2000);
  };

  const handleShareDailyTip = async () => {
    const res = await shareOrDownloadCard(
      {
        badge: 'Daily Islamic Reminder',
        title: dailyTip.title,
        arabicText: dailyTip.arabicText,
        bodyText: dailyTip.content,
        reference: dailyTip.reference
      },
      `noordaily-${dailyTip.id}.png`
    );
    if (res === 'downloaded') {
      setToast('Reminder image card saved!');
      setTimeout(() => setToast(''), 2000);
    }
  };

  const schedule = calculatePrayerSchedule({
    lat: prayerSettings.location.lat,
    lng: prayerSettings.location.lng,
    date: now,
    method: prayerSettings.method,
    madhab: prayerSettings.madhab
  });

  const countdown = formatCountdown(schedule.nextPrayer.time, now);
  const completedHabitsCount = HABIT_ITEMS.filter((h) => todayHabits[h.key]).length;
  const habitPct = Math.round((completedHabitsCount / HABIT_ITEMS.length) * 100);

  const quickNav = [
    {
      to: '/tasbih',
      label: t('nav.tasbih'),
      desc: 'Count daily Dhikr',
      icon: CircleDot,
      color: 'from-emerald-700 to-emerald-900',
      badge: 'Offline'
    },
    {
      to: '/adhkar',
      label: t('nav.adhkar'),
      desc: '67 authentic invocations',
      icon: HeartHandshake,
      color: 'from-teal-700 to-teal-900',
      badge: 'Full'
    },
    {
      to: '/quran',
      label: 'Quran',
      desc: 'Daily Surahs & Juz ’Amma',
      icon: BookOpenText,
      color: 'from-emerald-800 to-teal-950',
      badge: 'Audio'
    },
    {
      to: '/books',
      label: t('nav.books'),
      desc: '7 Arabic classical books',
      icon: BookOpen,
      color: 'from-emerald-800 to-teal-900',
      badge: 'RTL'
    },
    {
      to: '/prayers',
      label: 'Prayers',
      desc: 'Salah times & timer',
      icon: Clock,
      color: 'from-cyan-800 to-teal-950',
      badge: 'Live'
    },
    {
      to: '/qibla',
      label: 'Qibla',
      desc: `${Math.round(schedule.qiblaBearing)}° toward Makkah`,
      icon: Compass,
      color: 'from-amber-700 to-yellow-800',
      badge: 'Compass'
    },
    {
      to: '/names',
      label: '99 Names',
      desc: 'Asma’ul Husna flashcards',
      icon: Sparkles,
      color: 'from-yellow-700 to-amber-900',
      badge: 'Study'
    },
    {
      to: '/quiz',
      label: 'Quiz',
      desc: 'Test Islamic knowledge',
      icon: BrainCircuit,
      color: 'from-indigo-800 to-slate-900',
      badge: 'Fun'
    },
    {
      to: '/calendar',
      label: 'Calendar',
      desc: 'Hijri & Sunnah fasts',
      icon: CalendarDays,
      color: 'from-teal-800 to-emerald-950',
      badge: 'Hijri'
    },
    {
      to: '/guides',
      label: t('nav.images'),
      desc: 'Illustrated Wudu & Salah',
      icon: Compass,
      color: 'from-emerald-700 to-green-900',
      badge: 'Visual'
    },
    {
      to: '/zakat',
      label: 'Zakat',
      desc: '2.5% wealth calculator',
      icon: Calculator,
      color: 'from-slate-700 to-slate-900',
      badge: '2.5%'
    },
    {
      to: '/tips',
      label: t('nav.tips'),
      desc: '30 prophetic wisdoms',
      icon: Lightbulb,
      color: 'from-amber-800 to-orange-950',
      badge: 'Daily'
    }
  ];

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#064E3B] text-amber-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-emerald-600">
          {toast}
        </div>
      )}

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
                Strengthen your connection with Allah through remembrance, prayer, Quran, and beneficial daily routines.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-emerald-950/60 p-4 rounded-2xl border border-emerald-800/50 backdrop-blur-xs">
            <div className="text-center px-2">
              <span className="block text-2xl font-extrabold text-[#D4AF37]">
                {todayCounts}
              </span>
              <span className="text-[10px] text-emerald-200 uppercase tracking-wider">
                Tasbih
              </span>
            </div>
            <div className="w-px h-8 bg-emerald-800" />
            <div className="text-center px-2">
              <span className="block text-2xl font-extrabold text-amber-200">
                {favoriteCount}
              </span>
              <span className="text-[10px] text-emerald-200 uppercase tracking-wider">
                Saved
              </span>
            </div>
            <div className="w-px h-8 bg-emerald-800" />
            <div className="text-center px-2">
              <span className="block text-2xl font-extrabold text-emerald-300 flex items-center justify-center gap-0.5">
                {streakDays}
                <Flame className="w-4 h-4 text-amber-400" />
              </span>
              <span className="text-[10px] text-emerald-200 uppercase tracking-wider">
                Streak
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Prayer Times & Next-Salah Countdown Strip */}
      <section className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700/80 p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#064E3B] dark:text-[#D4AF37]">
              <Clock className="w-4 h-4" />
              <span>Next Prayer: {schedule.nextPrayer.name} ({schedule.nextPrayer.arabic})</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-amber-400" />
              <span>{prayerSettings.location.name} • {formatPrayerTime(schedule.nextPrayer.time, prayerSettings.location.tz)}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-center">
              <span className="text-[10px] uppercase text-emerald-700 dark:text-emerald-300 block font-semibold">
                Remaining
              </span>
              <span className="font-mono font-extrabold text-lg text-[#064E3B] dark:text-[#D4AF37]">
                {countdown}
              </span>
            </div>

            <Link
              to="/prayers"
              className="px-3.5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#043E2F] text-white text-xs font-bold transition shadow-xs"
            >
              All Times
            </Link>
          </div>
        </div>

        {/* Mini Prayer Strip */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {schedule.list.map((p) => {
            const isNext = p.prayer === schedule.nextPrayer.prayer;
            return (
              <Link
                key={p.key}
                to="/prayers"
                className={`p-2 rounded-xl text-center border transition ${
                  isNext
                    ? 'bg-[#064E3B] text-white border-[#D4AF37] shadow-xs'
                    : 'bg-gray-50 dark:bg-gray-900/50 border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                <span className={`block text-[10px] font-bold uppercase ${isNext ? 'text-amber-300' : 'text-gray-400'}`}>
                  {p.name}
                </span>
                <span className="block text-xs font-mono font-bold mt-0.5">
                  {formatPrayerTime(p.time, prayerSettings.location.tz)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Special Friday Jumu'ah Banner */}
      {isFriday && (
        <section className="rounded-3xl bg-gradient-to-r from-amber-600 to-yellow-700 p-5 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-100 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Jumu’ah Mubarak — Friday Sunnahs
            </span>
            <h3 className="font-bold text-base">
              Illuminated Friday: Read Surah Al-Kahf, Perform Ghusl & Increase Salawat ﷺ
            </h3>
            <p className="text-xs text-amber-50/90">
              Don’t miss the special hour before Maghrib when supplications are answered!
            </p>
          </div>

          <Link
            to="/quran?surah=18"
            className="shrink-0 px-4 py-2.5 rounded-xl bg-white text-amber-900 font-bold text-xs shadow hover:bg-amber-50 transition text-center"
          >
            Read Surah Al-Kahf →
          </Link>
        </section>
      )}

      {/* Daily Worship Habit Tracker */}
      <section className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700/80 p-5 shadow-xs space-y-3.5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#064E3B] dark:text-[#D4AF37]" />
              <span>Daily Worship Check-In</span>
            </h3>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">
              Tap to track today’s prayers & Sunnah habits ({completedHabitsCount}/{HABIT_ITEMS.length} completed)
            </p>
          </div>
          <span className="text-xs font-extrabold text-[#064E3B] dark:text-[#D4AF37] bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
            {habitPct}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#064E3B] to-[#D4AF37] transition-all duration-300"
            style={{ width: `${habitPct}%` }}
          />
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {HABIT_ITEMS.map((item) => {
            const done = !!todayHabits[item.key];
            return (
              <button
                key={item.key}
                onClick={() => toggleHabit(item.key)}
                className={`py-2 px-1.5 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                  done
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-600 text-[#064E3B] dark:text-emerald-300 shadow-xs'
                    : 'bg-gray-50 dark:bg-gray-900/40 border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-emerald-400'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-[#D4AF37]" />
                ) : (
                  <Circle className="w-4 h-4 text-gray-300 dark:text-gray-600" />
                )}
                <span className="text-[11px]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Continue Reading Shortcut (if user started a book) */}
      {recentRead && (
        <Link
          to={`/books?book=${recentRead.book.id}`}
          className="block rounded-2xl bg-gradient-to-r from-emerald-50 to-amber-50/70 dark:from-gray-800 dark:to-gray-800/80 border border-emerald-200 dark:border-gray-700 p-4 hover:shadow-md transition"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-xl bg-[#064E3B] text-[#D4AF37] shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                  {t('home.recentContent')} • {t('books.continueReading')}
                </span>
                <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate" dir="rtl">
                  {recentRead.book.title} — {recentRead.chapter.title}
                </h4>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-[#064E3B] dark:text-[#D4AF37] shrink-0" />
          </div>
        </Link>
      )}

      {/* Daily Reminder Card (Rotates Automatically Each Day) */}
      <section className="rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-sm border border-gray-100 dark:border-gray-700/60">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-[#064E3B] dark:text-[#D4AF37]">
            <Lightbulb className="w-5 h-5" />
            <h3 className="font-bold text-sm tracking-wide uppercase">
              {t('home.dailyReminder')}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShareDailyTip}
              className="flex items-center gap-1 text-xs text-gray-500 hover:text-emerald-700 dark:hover:text-amber-300 transition"
              title="Share Image Card"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Card</span>
            </button>
            <button
              onClick={handleCopyTip}
              className="flex items-center gap-1 text-xs text-gray-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition"
            >
              {copiedTip ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedTip ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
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
            All {tipsData.length} reminders <ChevronRight className="w-3.5 h-3.5" />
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

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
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
                <h4 className="font-bold text-sm">{item.label}</h4>
                <p className="text-[11px] text-white/75 mt-0.5 leading-snug">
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
