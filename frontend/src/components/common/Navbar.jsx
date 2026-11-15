import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { getHijriDate, getGregorianDate } from '../../utils/hijriDate';
import { 
  Sun, 
  Moon, 
  Globe, 
  Wifi, 
  WifiOff, 
  User, 
  Sparkles,
  ChevronDown
} from 'lucide-react';

export const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { isGuest, isOnline } = useAuth();
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const currentLang = i18n.language || 'en';
  const hijriStr = getHijriDate(new Date(), currentLang);
  const gregorianStr = getGregorianDate(new Date(), currentLang);

  const languages = [
    { code: 'en', label: 'English', dir: 'ltr' },
    { code: 'ar', label: 'العربية (Arabic)', dir: 'rtl' },
    { code: 'am', label: 'አማርኛ (Amharic)', dir: 'ltr' },
    { code: 'om', label: 'Afaan Oromoo', dir: 'ltr' }
  ];

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    setLangMenuOpen(false);
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#064E3B] text-white shadow-md border-b border-emerald-900/40">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between">
        {/* Brand & Date */}
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-amber-600 flex items-center justify-center shadow-inner">
            <Sparkles className="w-6 h-6 text-[#064E3B]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg leading-tight tracking-wide text-white">
                {t('app.name')}
              </h1>
              {/* Online/Offline status pill */}
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${
                  isOnline 
                    ? 'bg-emerald-900/60 text-emerald-200 border border-emerald-700/50' 
                    : 'bg-amber-900/70 text-amber-200 border border-amber-600/50'
                }`}
              >
                {isOnline ? <Wifi className="w-2.5 h-2.5" /> : <WifiOff className="w-2.5 h-2.5" />}
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </div>
            <p className="text-xs text-amber-200/90 font-medium">
              {hijriStr} • <span className="opacity-75 text-[11px]">{gregorianStr}</span>
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-800/60 hover:bg-emerald-700/60 text-xs font-medium text-emerald-50 transition border border-emerald-700/40"
              title="Change Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="uppercase">{currentLang}</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 rtl:left-0 rtl:right-auto mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-1.5 z-50 text-gray-800 dark:text-gray-100 animate-in fade-in zoom-in-95 duration-100">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => handleLanguageChange(l.code)}
                    className={`w-full text-left rtl:text-right px-4 py-2 text-sm flex items-center justify-between hover:bg-emerald-50 dark:hover:bg-gray-700 ${
                      currentLang === l.code ? 'font-bold text-[#064E3B] dark:text-emerald-400 bg-emerald-50/50 dark:bg-gray-700/50' : ''
                    }`}
                  >
                    <span>{l.label}</span>
                    {currentLang === l.code && <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-emerald-800/60 hover:bg-emerald-700/60 text-emerald-100 transition border border-emerald-700/40"
            title="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-300" />
            ) : (
              <Moon className="w-4 h-4 text-emerald-100" />
            )}
          </button>

          {/* Guest / User Badge */}
          <div
            className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-emerald-900/60 border border-emerald-700/40 text-[11px] text-amber-200"
            title={isGuest ? 'Guest Mode (Offline)' : 'Registered User'}
          >
            <User className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isGuest ? 'Guest' : 'User'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

