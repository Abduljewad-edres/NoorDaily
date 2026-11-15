import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Lightbulb, 
  FileText, 
  Bookmark, 
  Settings, 
  User, 
  X, 
  ChevronRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export const MoreDrawer = ({ isOpen, onClose }) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  const moreItems = [
    {
      to: '/tips',
      label: t('nav.tips'),
      desc: 'Daily Islamic reminders and wisdom',
      icon: Lightbulb,
      color: 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400'
    },
    {
      to: '/notes',
      label: t('nav.notes'),
      desc: 'Your reflections and Islamic lessons',
      icon: FileText,
      color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400'
    },
    {
      to: '/favorites',
      label: t('nav.favorites'),
      desc: 'Saved books, adhkar, and guides',
      icon: Bookmark,
      color: 'bg-teal-100 text-teal-700 dark:bg-teal-950/50 dark:text-teal-400'
    },
    {
      to: '/settings',
      label: t('nav.settings'),
      desc: 'Languages, themes, and offline cache',
      icon: Settings,
      color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
    },
    {
      to: '/profile',
      label: t('nav.profile'),
      desc: 'Guest mode status & cloud synchronization',
      icon: User,
      color: 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full sm:max-w-md bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 p-5 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-250"
      >
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="NoorDaily"
              className="w-8 h-8 rounded-lg object-cover border border-amber-400/40 shrink-0"
            />
            <div>
              <h2 className="font-bold text-gray-900 dark:text-white text-base">
                {t('nav.more')}
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {t('app.tagline')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {moreItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-emerald-50/50 dark:hover:bg-gray-800/70 border border-gray-100 dark:border-gray-800/60 transition group"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-left rtl:text-right">
                    <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100 group-hover:text-[#064E3B] dark:group-hover:text-[#D4AF37] transition">
                      {item.label}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition" />
              </NavLink>
            );
          })}
        </div>

        <div className="mt-5 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
          <p className="text-[11px] text-emerald-800 dark:text-emerald-300 leading-snug">
            All features are 100% offline-ready. Your remembrance sessions and personal notes remain stored securely on your device.
          </p>
        </div>
      </div>
    </div>
  );
};

