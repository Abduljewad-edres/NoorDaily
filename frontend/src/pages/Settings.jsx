import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { 
  Settings as SettingsIcon, 
  Globe, 
  Moon, 
  Sun, 
  Volume2, 
  Vibrate, 
  HardDrive, 
  Trash2, 
  Info, 
  Check, 
  Smartphone,
  Sparkles
} from 'lucide-react';
import { db } from '../database/db';

export const Settings = () => {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();

  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem('noordaily_sound') !== 'false';
  });

  const [vibrateEnabled, setVibrateEnabled] = useState(() => {
    return localStorage.getItem('noordaily_vibrate') !== 'false';
  });

  const [storageStats, setStorageStats] = useState({
    sessions: 0,
    notes: 0,
    bookmarks: 0
  });

  const [toastMessage, setToastMessage] = useState('');

  const currentLang = i18n.language || 'en';

  const languages = [
    { code: 'en', label: 'English', native: 'English', dir: 'ltr' },
    { code: 'ar', label: 'العربية', native: 'Arabic', dir: 'rtl' },
    { code: 'am', label: 'አማርኛ', native: 'Amharic', dir: 'ltr' },
    { code: 'om', label: 'Afaan Oromoo', native: 'Oromo', dir: 'ltr' }
  ];

  const loadStorageStats = async () => {
    try {
      const sessions = await db.tasbihSessions.count();
      const notes = await db.notes.count();
      const bookmarks = await db.bookmarks.count();
      setStorageStats({ sessions, notes, bookmarks });
    } catch (e) {
      console.log('Storage stat error:', e);
    }
  };

  useEffect(() => {
    loadStorageStats();
  }, []);

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    showToast('Language updated');
  };

  const handleClearCache = async () => {
    if (window.confirm('Clear local history and cache? Notes and bookmarks will be kept.')) {
      await db.tasbihSessions.clear();
      showToast('Cache cleared successfully');
      loadStorageStats();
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
      <div className="rounded-3xl bg-gradient-to-r from-gray-800 to-slate-900 p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
          <SettingsIcon className="w-4 h-4" />
          <span>{t('settings.title')}</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          Personalize Your Experience
        </h2>
        <p className="text-xs text-gray-300 mt-1 max-w-lg">
          Configure multilingual preferences, tactile feedback, appearance, and local offline storage.
        </p>
      </div>

      {/* Language Section */}
      <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 space-y-3">
        <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold text-sm">
          <Globe className="w-4 h-4 text-[#064E3B] dark:text-[#D4AF37]" />
          <span>{t('settings.language')} (4 Languages Supported)</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => handleLanguageChange(l.code)}
              className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1 ${
                currentLang === l.code
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-[#064E3B] text-[#064E3B] dark:text-[#D4AF37] font-bold shadow-xs'
                  : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50'
              }`}
            >
              <span className="text-sm font-semibold">{l.label}</span>
              <span className="text-[10px] text-gray-400">
                {l.native} {l.dir === 'rtl' ? '(RTL)' : ''}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Theme Section */}
      <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 space-y-3">
        <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold text-sm">
          <Sun className="w-4 h-4 text-[#064E3B] dark:text-[#D4AF37]" />
          <span>{t('settings.theme')}</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            { id: 'light', label: t('settings.light'), icon: Sun },
            { id: 'dark', label: t('settings.dark'), icon: Moon },
            { id: 'system', label: t('settings.system'), icon: Smartphone }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTheme(item.id)}
                className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                  theme === item.id
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-[#064E3B] text-[#064E3B] dark:text-[#D4AF37] font-bold'
                    : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback Settings */}
      <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 space-y-3">
        <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold text-sm">
          <Volume2 className="w-4 h-4 text-[#064E3B] dark:text-[#D4AF37]" />
          <span>{t('settings.feedback')}</span>
        </div>

        <div className="space-y-2">
          {/* Audio Click */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/40">
            <div>
              <p className="font-semibold text-xs text-gray-900 dark:text-gray-100">
                {t('settings.clickSound')}
              </p>
              <p className="text-[11px] text-gray-500">
                Play click sound on Tasbih and Adhkar counters
              </p>
            </div>
            <button
              onClick={() => {
                const n = !soundEnabled;
                setSoundEnabled(n);
                localStorage.setItem('noordaily_sound', n.toString());
              }}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition duration-200 ${
                soundEnabled ? 'bg-[#064E3B] justify-end' : 'bg-gray-300 dark:bg-gray-600 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>

          {/* Vibration */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/40">
            <div>
              <p className="font-semibold text-xs text-gray-900 dark:text-gray-100">
                {t('settings.vibration')}
              </p>
              <p className="text-[11px] text-gray-500">
                Gentle haptic feedback when tapping counter
              </p>
            </div>
            <button
              onClick={() => {
                const n = !vibrateEnabled;
                setVibrateEnabled(n);
                localStorage.setItem('noordaily_vibrate', n.toString());
              }}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition duration-200 ${
                vibrateEnabled ? 'bg-[#064E3B] justify-end' : 'bg-gray-300 dark:bg-gray-600 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>
        </div>
      </div>

      {/* Offline Storage Info & Clear */}
      <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold text-sm">
            <HardDrive className="w-4 h-4 text-[#064E3B] dark:text-[#D4AF37]" />
            <span>{t('settings.offlineData')}</span>
          </div>

          <button
            onClick={handleClearCache}
            className="text-xs text-red-600 hover:underline flex items-center gap-1 font-semibold"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t('settings.clearData')}</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/40">
            <span className="block font-bold text-base text-[#064E3B] dark:text-[#D4AF37]">
              {storageStats.sessions}
            </span>
            <span className="text-gray-500 text-[10px]">Tasbih Sessions</span>
          </div>

          <div className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/40">
            <span className="block font-bold text-base text-[#064E3B] dark:text-[#D4AF37]">
              {storageStats.notes}
            </span>
            <span className="text-gray-500 text-[10px]">Personal Notes</span>
          </div>

          <div className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/40">
            <span className="block font-bold text-base text-[#064E3B] dark:text-[#D4AF37]">
              {storageStats.bookmarks}
            </span>
            <span className="text-gray-500 text-[10px]">Saved Favorites</span>
          </div>
        </div>
      </div>

      {/* About Box */}
      <div className="p-5 rounded-3xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40 flex items-center gap-3">
        <img
          src="/logo.png"
          alt="NoorDaily"
          className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-amber-400/40 shrink-0"
        />
        <div>
          <h4 className="font-bold text-xs text-emerald-950 dark:text-emerald-200">
            {t('app.name')} — {t('app.tagline')}
          </h4>
          <p className="text-[11px] text-emerald-800 dark:text-emerald-400 mt-0.5">
            Designed to serve Muslims worldwide with authentic knowledge, remembrance, and offline accessibility. Version 1.0 (PWA)
          </p>
        </div>
      </div>
    </div>
  );
};

