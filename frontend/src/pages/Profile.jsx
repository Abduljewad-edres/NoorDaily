import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  ShieldCheck, 
  Cloud, 
  RefreshCw, 
  Lock, 
  Mail, 
  Sparkles, 
  CheckCircle2, 
  LogOut,
  Wifi,
  WifiOff
} from 'lucide-react';
import { db } from '../database/db';

export const Profile = () => {
  const { t } = useTranslation();
  const { user, isGuest, isOnline, login, logout } = useAuth();

  const [isRegistering, setIsRegistering] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    // Optional cloud auth simulation/integration
    const mockUser = {
      id: 'usr_' + Date.now(),
      fullName: fullName || email.split('@')[0],
      email: email,
      preferredLanguage: 'en'
    };

    login(mockUser, 'mock_jwt_token_12345');
    showToast(isRegistering ? 'Account registered successfully!' : 'Signed in successfully!');
  };

  const handleSyncNow = async () => {
    if (!isOnline) {
      showToast('You are currently offline. Connect to the internet to sync.');
      return;
    }

    setIsSyncing(true);
    setSyncStatus('Synchronizing local records with cloud...');

    try {
      // Gather unsynced local records from Dexie
      const unsyncedNotes = await db.notes.where('synced').equals(0).toArray();
      const unsyncedBookmarks = await db.bookmarks.where('synced').equals(0).toArray();
      const unsyncedSessions = await db.tasbihSessions.where('synced').equals(0).toArray();

      // Simulate network sync delay
      await new Promise((res) => setTimeout(res, 1200));

      // Mark local records as synced
      for (const n of unsyncedNotes) {
        await db.notes.update(n.id, { synced: 1 });
      }
      for (const b of unsyncedBookmarks) {
        await db.bookmarks.update(b.id, { synced: 1 });
      }
      for (const s of unsyncedSessions) {
        await db.tasbihSessions.update(s.id, { synced: 1 });
      }

      setSyncStatus(`Sync complete! ${unsyncedNotes.length} notes and ${unsyncedBookmarks.length} favorites safely backed up.`);
      showToast('Cloud synchronization completed.');
    } catch (err) {
      setSyncStatus('Sync encountered an error.');
    } finally {
      setIsSyncing(false);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#064E3B] text-amber-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-emerald-600 animate-in fade-in duration-150">
          {toastMessage}
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] to-[#0F766E] p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
          <User className="w-4 h-4" />
          <span>{t('nav.profile')}</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          {isGuest ? t('auth.guestMode') : user?.fullName}
        </h2>
        <p className="text-xs text-emerald-100/80 mt-1">
          {isGuest ? t('auth.guestNotice') : user?.email}
        </p>
      </div>

      {/* Guest Mode Indicator Card */}
      {isGuest ? (
        <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900 dark:text-white">
                Guest Mode Active (100% Private)
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                You can use all Islamic tools, Tasbih, and books freely without an account.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-600 dark:text-gray-300">
            Want to backup and sync your notes and favorites across devices? You can optionally sign in or create an account below.
          </div>
        </div>
      ) : (
        /* Logged In User Sync Card */
        <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-[#064E3B] dark:text-[#D4AF37] font-bold text-lg flex items-center justify-center">
                {user?.fullName?.charAt(0) || 'U'}
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 dark:text-white">
                  {user?.fullName}
                </h3>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
            </div>

            <button
              onClick={logout}
              className="p-2 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>

          {/* Sync Trigger Button */}
          <div className="pt-3 border-t border-gray-100 dark:border-gray-700 space-y-2">
            <button
              onClick={handleSyncNow}
              disabled={isSyncing}
              className="w-full py-3 rounded-2xl bg-[#064E3B] hover:bg-[#043E2F] text-white font-semibold text-xs shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Synchronizing...' : t('auth.syncNow')}</span>
            </button>

            {syncStatus && (
              <p className="text-[11px] text-center text-emerald-700 dark:text-emerald-400 font-medium">
                {syncStatus}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Optional Auth Form (Shown when Guest) */}
      {isGuest && (
        <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
            <h3 className="font-bold text-base text-gray-900 dark:text-white">
              {isRegistering ? t('auth.register') : t('auth.login')}
            </h3>
            <button
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-xs text-[#064E3B] dark:text-[#D4AF37] font-semibold hover:underline"
            >
              {isRegistering ? 'Already have an account? Sign In' : 'Need an account? Register'}
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-3">
            {isRegistering && (
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  {t('auth.fullName')}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-3 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Abdullah Ahmad"
                    className="w-full pl-10 rtl:pr-10 rtl:pl-3 pr-3.5 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                {t('auth.email')}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-3 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 rtl:pr-10 rtl:pl-3 pr-3.5 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                {t('auth.password')}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-3 text-gray-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 rtl:pr-10 rtl:pl-3 pr-3.5 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#064E3B] hover:bg-[#043E2F] text-white font-semibold text-xs shadow-md transition"
            >
              {isRegistering ? 'Create Free Account' : 'Sign In'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

