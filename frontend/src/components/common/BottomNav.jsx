import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Home, 
  CircleDot, 
  BookOpen, 
  HeartHandshake, 
  Compass, 
  Menu 
} from 'lucide-react';

export const BottomNav = ({ onOpenMore }) => {
  const { t } = useTranslation();

  const navItems = [
    { to: '/', label: t('nav.home'), icon: Home },
    { to: '/tasbih', label: t('nav.tasbih'), icon: CircleDot },
    { to: '/books', label: t('nav.books'), icon: BookOpen },
    { to: '/adhkar', label: t('nav.adhkar'), icon: HeartHandshake },
    { to: '/guides', label: t('nav.images'), icon: Compass }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 shadow-lg px-2 py-1">
      <div className="max-w-lg mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition duration-150 min-w-[56px] ${
                  isActive
                    ? 'text-[#064E3B] dark:text-[#D4AF37] font-semibold'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`p-1 rounded-xl transition-all ${
                      isActive
                        ? 'bg-emerald-100/70 dark:bg-emerald-950/60 scale-105'
                        : ''
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] mt-0.5 tracking-tight truncate max-w-[62px]">
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}

        {/* More Drawer Button */}
        <button
          onClick={onOpenMore}
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl text-gray-500 dark:text-gray-400 hover:text-[#064E3B] dark:hover:text-[#D4AF37] transition min-w-[56px]"
        >
          <div className="p-1 rounded-xl">
            <Menu className="w-5 h-5" />
          </div>
          <span className="text-[10px] mt-0.5 tracking-tight truncate max-w-[62px]">
            {t('nav.more')}
          </span>
        </button>
      </div>
    </nav>
  );
};

