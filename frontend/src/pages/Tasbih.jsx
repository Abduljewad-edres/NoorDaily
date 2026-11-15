import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  RotateCcw, 
  Undo2, 
  Volume2, 
  VolumeX, 
  Vibrate, 
  History, 
  Plus, 
  Target, 
  CheckCircle2, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { defaultDhikrList } from '../features/tasbih/tasbihData';
import { soundService } from '../utils/audioFeedback';
import { db } from '../database/db';

export const Tasbih = () => {
  const { t } = useTranslation();

  // Load state from local storage or Dexie
  const [selectedDhikr, setSelectedDhikr] = useState(() => {
    const saved = localStorage.getItem('noordaily_current_dhikr');
    return saved ? JSON.parse(saved) : defaultDhikrList[0];
  });

  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem('noordaily_current_count');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [target, setTarget] = useState(() => {
    const saved = localStorage.getItem('noordaily_current_target');
    return saved ? parseInt(saved, 10) : defaultDhikrList[0].defaultTarget;
  });

  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem('noordaily_sound') !== 'false';
  });

  const [vibrateEnabled, setVibrateEnabled] = useState(() => {
    return localStorage.getItem('noordaily_vibrate') !== 'false';
  });

  const [showHistory, setShowHistory] = useState(false);
  const [historyList, setHistoryList] = useState([]);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customArabic, setCustomArabic] = useState('');
  const [customTranslit, setCustomTranslit] = useState('');
  const [customTarget, setCustomTarget] = useState(33);
  const [targetCelebrated, setTargetCelebrated] = useState(false);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('noordaily_current_count', count.toString());
  }, [count]);

  useEffect(() => {
    localStorage.setItem('noordaily_current_target', target.toString());
  }, [target]);

  useEffect(() => {
    localStorage.setItem('noordaily_current_dhikr', JSON.stringify(selectedDhikr));
  }, [selectedDhikr]);

  // Load history from Dexie
  const loadHistory = async () => {
    try {
      const sessions = await db.tasbihSessions.orderBy('id').reverse().limit(15).toArray();
      setHistoryList(sessions);
    } catch (err) {
      console.log('Error loading history:', err);
    }
  };

  useEffect(() => {
    if (showHistory) {
      loadHistory();
    }
  }, [showHistory]);

  const handleIncrement = () => {
    const nextCount = count + 1;
    setCount(nextCount);

    // Audio feedback
    if (soundEnabled) {
      soundService.playClick();
    }

    // Haptic feedback
    if (vibrateEnabled && navigator.vibrate) {
      navigator.vibrate(35);
    }

    // Target reached check
    if (target > 0 && nextCount === target) {
      setTargetCelebrated(true);
      if (soundEnabled) {
        soundService.playSuccess();
      }
      if (vibrateEnabled && navigator.vibrate) {
        navigator.vibrate([80, 50, 120]);
      }
      // Save completed session to Dexie
      saveSession(nextCount);
    }
  };

  const handleUndo = () => {
    if (count > 0) {
      setCount(count - 1);
      if (vibrateEnabled && navigator.vibrate) {
        navigator.vibrate(20);
      }
    }
  };

  const handleReset = () => {
    if (count > 0) {
      // Save current session before reset if count > 0
      saveSession(count);
    }
    setCount(0);
    setTargetCelebrated(false);
  };

  const saveSession = async (currentCount) => {
    try {
      await db.tasbihSessions.add({
        dhikrName: selectedDhikr.transliteration || selectedDhikr.arabic,
        count: currentCount,
        target: target,
        startedAt: new Date(),
        completedAt: new Date(),
        synced: 0
      });
      loadHistory();
    } catch (err) {
      console.log('Error saving session:', err);
    }
  };

  const handleSelectDhikr = (d) => {
    setSelectedDhikr(d);
    setTarget(d.defaultTarget || 33);
    setCount(0);
    setTargetCelebrated(false);
  };

  const handleAddCustomDhikr = async (e) => {
    e.preventDefault();
    if (!customArabic.trim()) return;

    const newDhikr = {
      id: 'custom-' + Date.now(),
      arabic: customArabic.trim(),
      transliteration: customTranslit.trim() || customArabic.trim(),
      translation: 'Custom personal remembrance',
      defaultTarget: parseInt(customTarget, 10) || 33
    };

    handleSelectDhikr(newDhikr);
    setShowCustomModal(false);
    setCustomArabic('');
    setCustomTranslit('');
  };

  // Progress percentage
  const progressPercent = target > 0 ? Math.min(100, Math.round((count / target) * 100)) : 0;

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      {/* Top Dhikr Selector Bar */}
      <div className="rounded-2xl bg-white dark:bg-gray-800 p-4 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            {t('tasbih.selectDhikr')}
          </span>
          <button
            onClick={() => setShowCustomModal(true)}
            className="text-xs font-semibold text-[#064E3B] dark:text-[#D4AF37] hover:underline flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t('tasbih.addCustom')}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {defaultDhikrList.map((d) => (
            <button
              key={d.id}
              onClick={() => handleSelectDhikr(d)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                selectedDhikr.id === d.id
                  ? 'bg-[#064E3B] text-white shadow-sm'
                  : 'bg-gray-100 dark:bg-gray-700/60 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {d.transliteration}
            </button>
          ))}
        </div>
      </div>

      {/* Main Dhikr Card with Arabic & Meaning */}
      <div className="text-center py-4 px-6 rounded-3xl bg-gradient-to-b from-white to-emerald-50/30 dark:from-gray-800 dark:to-gray-800/60 border border-gray-100 dark:border-gray-700 shadow-sm space-y-2">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#064E3B] dark:text-[#D4AF37] font-serif leading-relaxed" dir="rtl">
          {selectedDhikr.arabic}
        </h2>
        <p className="text-base font-semibold text-gray-800 dark:text-gray-200">
          {selectedDhikr.transliteration}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 italic">
          "{selectedDhikr.translation}"
        </p>
      </div>

      {/* Target & Feedback Controls */}
      <div className="flex items-center justify-between px-2 text-xs">
        {/* Targets selector */}
        <div className="flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-500 font-medium">Target:</span>
          {[33, 99, 100, 500].map((tVal) => (
            <button
              key={tVal}
              onClick={() => setTarget(tVal)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                target === tVal
                  ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
            >
              {tVal}
            </button>
          ))}
        </div>

        {/* Audio & Haptic Toggles */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              localStorage.setItem('noordaily_sound', next.toString());
            }}
            className={`p-1.5 rounded-lg border transition ${
              soundEnabled
                ? 'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-300 text-emerald-800 dark:text-emerald-300'
                : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400'
            }`}
            title="Toggle Sound"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              const next = !vibrateEnabled;
              setVibrateEnabled(next);
              localStorage.setItem('noordaily_vibrate', next.toString());
            }}
            className={`p-1.5 rounded-lg border transition ${
              vibrateEnabled
                ? 'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-300 text-emerald-800 dark:text-emerald-300'
                : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400'
            }`}
            title="Toggle Vibration"
          >
            <Vibrate className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Central Large Tap Button Area */}
      <div className="flex flex-col items-center justify-center py-6">
        <div className="relative flex items-center justify-center">
          {/* Circular Progress Ring */}
          <svg className="w-64 h-64 sm:w-72 sm:h-72 transform -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="44%"
              className="stroke-gray-200 dark:stroke-gray-700"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="50%"
              cy="50%"
              r="44%"
              className="stroke-[#D4AF37] transition-all duration-200 ease-out"
              strokeWidth="10"
              strokeDasharray="600"
              strokeDashoffset={600 - (600 * progressPercent) / 100}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          {/* Central Interactive Tap Button */}
          <button
            onClick={handleIncrement}
            className="absolute inset-4 rounded-full bg-gradient-to-br from-[#064E3B] via-[#08634b] to-[#042f24] text-white shadow-2xl active:scale-95 transition-transform duration-100 flex flex-col items-center justify-center select-none cursor-pointer border-4 border-emerald-700/40"
          >
            <span className="text-6xl sm:text-7xl font-extrabold tracking-tighter text-white drop-shadow">
              {count}
            </span>
            <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold mt-1">
              {target > 0 ? `/ ${target}` : t('tasbih.tapToCount')}
            </span>
            <span className="text-[11px] text-emerald-200/80 mt-1">
              {progressPercent}% Complete
            </span>
          </button>
        </div>

        {/* Target Reached Banner */}
        {targetCelebrated && (
          <div className="mt-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-100 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs font-semibold animate-in zoom-in-95 duration-200">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>{t('tasbih.targetReached')}</span>
          </div>
        )}
      </div>

      {/* Bottom Actions: Reset, Undo, History */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={handleUndo}
          disabled={count === 0}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold shadow-xs disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
        >
          <Undo2 className="w-4 h-4" />
          <span>{t('tasbih.undo')}</span>
        </button>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-xs font-semibold shadow-xs hover:bg-red-100 transition"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{t('tasbih.reset')}</span>
        </button>

        <button
          onClick={() => setShowHistory(!showHistory)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold shadow-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition"
        >
          <History className="w-4 h-4 text-[#064E3B] dark:text-[#D4AF37]" />
          <span>{t('tasbih.history')}</span>
        </button>
      </div>

      {/* History Drawer / Modal */}
      {showHistory && (
        <div className="rounded-2xl bg-white dark:bg-gray-800 p-5 border border-gray-200 dark:border-gray-700 shadow-md space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
            <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
              <History className="w-4 h-4 text-[#064E3B] dark:text-[#D4AF37]" />
              <span>{t('tasbih.history')}</span>
            </h3>
            <span className="text-[11px] text-gray-400">Offline Recorded</span>
          </div>

          {historyList.length === 0 ? (
            <p className="text-xs text-gray-500 py-3 text-center">
              No previous sessions saved yet. Start counting!
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {historyList.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 dark:bg-gray-700/40 text-xs"
                >
                  <div>
                    <p className="font-bold text-gray-800 dark:text-gray-200">
                      {item.dhikrName}
                    </p>
                    <span className="text-[10px] text-gray-400">
                      {new Date(item.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-extrabold text-[#064E3B] dark:text-[#D4AF37] text-sm">
                      {item.count}
                    </span>
                    <span className="text-[10px] text-gray-400 block">
                      Target: {item.target || 'None'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add Custom Dhikr Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-sm bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-2xl border border-gray-200 dark:border-gray-800 space-y-4">
            <h3 className="font-bold text-base text-gray-900 dark:text-white">
              {t('tasbih.customDhikr')}
            </h3>

            <form onSubmit={handleAddCustomDhikr} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Arabic Text (النص العربي)
                </label>
                <input
                  type="text"
                  required
                  dir="rtl"
                  value={customArabic}
                  onChange={(e) => setCustomArabic(e.target.value)}
                  placeholder="مثال: لا حول ولا قوة إلا بالله"
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-serif"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Transliteration / Name
                </label>
                <input
                  type="text"
                  value={customTranslit}
                  onChange={(e) => setCustomTranslit(e.target.value)}
                  placeholder="e.g. La hawla wa la quwwata..."
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Target Count
                </label>
                <input
                  type="number"
                  min="1"
                  value={customTarget}
                  onChange={(e) => setCustomTarget(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#064E3B] text-white text-xs font-semibold shadow-sm"
                >
                  Add Dhikr
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

