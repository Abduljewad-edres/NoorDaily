import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Clock,
  MapPin,
  Navigation,
  Compass,
  Sun,
  Moon,
  Sunrise,
  Sunset,
  Sliders,
  Check,
  Sparkles
} from 'lucide-react';
import {
  PRESET_CITIES,
  CALCULATION_METHODS,
  DEFAULT_LOCATION,
  getSavedPrayerSettings,
  savePrayerSettings,
  calculatePrayerSchedule,
  formatPrayerTime,
  formatCountdown
} from '../utils/prayerTimes';
import { getHijriDate } from '../utils/hijriDate';

export const PrayerTimes = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [method, setMethod] = useState('MuslimWorldLeague');
  const [madhab, setMadhab] = useState('shafi');
  const [now, setNow] = useState(new Date());
  const [showSettings, setShowSettings] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    getSavedPrayerSettings().then((saved) => {
      setLocation(saved.location);
      setMethod(saved.method);
      setMadhab(saved.madhab);
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleCitySelect = async (cityId) => {
    const city = PRESET_CITIES.find((c) => c.id === cityId);
    if (!city) return;
    setLocation(city);
    const nextMethod = city.method || method;
    setMethod(nextMethod);
    await savePrayerSettings({ location: city, method: nextMethod, madhab });
    showToastMsg(`Location updated to ${city.name}`);
  };

  const handleMethodChange = async (newMethod) => {
    setMethod(newMethod);
    await savePrayerSettings({ location, method: newMethod, madhab });
    showToastMsg('Calculation method updated');
  };

  const handleMadhabChange = async (newMadhab) => {
    setMadhab(newMadhab);
    await savePrayerSettings({ location, method, madhab: newMadhab });
    showToastMsg(`Asr juristic method set to ${newMadhab === 'hanafi' ? 'Hanafi' : 'Shafi/Standard'}`);
  };

  const detectGPS = () => {
    if (!navigator.geolocation) {
      showToastMsg('Geolocation is not supported on this device.');
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const gpsLoc = {
          id: 'gps',
          name: `My GPS Location (${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°)`,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };
        setLocation(gpsLoc);
        await savePrayerSettings({ location: gpsLoc, method, madhab });
        setLocLoading(false);
        showToastMsg('GPS coordinates saved offline!');
      },
      () => {
        setLocLoading(false);
        showToastMsg('Could not access GPS permission. Please choose a city.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const schedule = calculatePrayerSchedule({
    lat: location.lat,
    lng: location.lng,
    date: now,
    method,
    madhab
  });

  const countdown = formatCountdown(schedule.nextPrayer.time, now);

  const getPrayerIcon = (key) => {
    switch (key) {
      case 'fajr': return Sunrise;
      case 'sunrise': return Sun;
      case 'dhuhr': return Sun;
      case 'asr': return Sun;
      case 'maghrib': return Sunset;
      case 'isha': return Moon;
      default: return Clock;
    }
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#064E3B] text-amber-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg border border-emerald-600">
          {toast}
        </div>
      )}

      {/* Hero Next Prayer Countdown Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#064E3B] via-[#043E2F] to-[#022C22] p-6 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Clock className="w-4 h-4" />
              <span>Offline Prayer Times</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Next: {schedule.nextPrayer.name}{' '}
              <span className="font-serif text-amber-300 text-xl sm:text-2xl" dir="rtl">
                ({schedule.nextPrayer.arabic})
              </span>
            </h2>
            <p className="text-xs text-emerald-100/80 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{location.name} • {getHijriDate(now, currentLang)}</span>
            </p>
          </div>

          <div className="bg-emerald-950/70 border border-emerald-700/50 rounded-2xl px-5 py-3.5 text-center shrink-0">
            <span className="text-[10px] uppercase tracking-widest text-emerald-300 block">
              Time Remaining
            </span>
            <span className="text-3xl font-mono font-extrabold text-[#D4AF37] tracking-wider">
              {countdown}
            </span>
            <span className="block text-xs text-emerald-200 mt-0.5">
              Adhan at {formatPrayerTime(schedule.nextPrayer.time, location.tz)}
            </span>
          </div>
        </div>

        {/* Action Strip */}
        <div className="mt-5 pt-4 border-t border-emerald-800/60 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={detectGPS}
              disabled={locLoading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-800/80 hover:bg-emerald-700 text-xs font-semibold transition"
            >
              <Navigation className="w-3.5 h-3.5 text-amber-300" />
              <span>{locLoading ? 'Locating...' : 'Detect GPS'}</span>
            </button>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>City & Calculation</span>
            </button>
          </div>

          <Link
            to="/qibla"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#D4AF37] text-emerald-950 text-xs font-bold shadow-sm hover:bg-amber-400 transition"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Qibla ({Math.round(schedule.qiblaBearing)}°)</span>
          </Link>
        </div>
      </div>

      {/* Location & Method Settings Panel */}
      {showSettings && (
        <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#064E3B] dark:text-[#D4AF37]" />
            <span>Configure Location & Calculation Method</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1.5">
                Select City (Works 100% Offline)
              </label>
              <select
                value={location.id}
                onChange={(e) => handleCitySelect(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white outline-none"
              >
                {location.id === 'gps' && (
                  <option value="gps">{location.name}</option>
                )}
                {PRESET_CITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1.5">
                Calculation Authority
              </label>
              <select
                value={method}
                onChange={(e) => handleMethodChange(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white outline-none"
              >
                {CALCULATION_METHODS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1.5">
              Asr Juristic School (Madhab)
            </label>
            <div className="flex gap-2">
              {[
                { id: 'shafi', label: 'Standard (Shafi, Maliki, Hanbali)' },
                { id: 'hanafi', label: 'Hanafi (Later Asr)' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => handleMadhabChange(m.id)}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                    madhab === m.id
                      ? 'bg-[#064E3B] text-white border-[#064E3B]'
                      : 'bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Daily Prayer Schedule List */}
      <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white">
            Today's Prayer Schedule
          </h3>
          <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Calculated Locally
          </span>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-gray-700/70">
          {schedule.list.map((item) => {
            const Icon = getPrayerIcon(item.key);
            const isNext = item.prayer === schedule.nextPrayer.prayer;
            const isPast = item.time < now && !isNext;

            return (
              <div
                key={item.key}
                className={`flex items-center justify-between px-5 py-4 transition ${
                  isNext
                    ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-l-4 border-[#064E3B] dark:border-[#D4AF37]'
                    : isPast
                    ? 'opacity-65'
                    : ''
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`p-2.5 rounded-xl ${
                      isNext
                        ? 'bg-[#064E3B] text-[#D4AF37]'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-gray-900 dark:text-white">
                        {item.name}
                      </span>
                      <span className="font-serif text-sm text-[#064E3B] dark:text-[#D4AF37]" dir="rtl">
                        {item.arabic}
                      </span>
                      {isNext && (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                          Upcoming
                        </span>
                      )}
                    </div>
                    {item.key === 'sunrise' && (
                      <span className="text-[11px] text-gray-500 dark:text-gray-400">
                        End of Fajr prayer time
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono font-bold text-base ${
                      isNext
                        ? 'text-[#064E3B] dark:text-[#D4AF37]'
                        : 'text-gray-800 dark:text-gray-200'
                    }`}
                  >
                    {formatPrayerTime(item.time, location.tz)}
                  </span>
                  {isPast && <Check className="w-4 h-4 text-emerald-600" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
