import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Prayer,
  Qibla,
  Madhab
} from 'adhan';
import { db } from '../database/db';

export const PRESET_CITIES = [
  { id: 'addis-ababa', name: 'Addis Ababa, Ethiopia', lat: 9.032, lng: 38.7469, method: 'MuslimWorldLeague', tz: 'Africa/Addis_Ababa' },
  { id: 'adama', name: 'Adama (Nazreth), Ethiopia', lat: 8.54, lng: 39.27, method: 'MuslimWorldLeague', tz: 'Africa/Addis_Ababa' },
  { id: 'jimma', name: 'Jimma, Ethiopia', lat: 7.6734, lng: 36.8344, method: 'MuslimWorldLeague', tz: 'Africa/Addis_Ababa' },
  { id: 'harar', name: 'Harar, Ethiopia', lat: 9.3139, lng: 42.1182, method: 'MuslimWorldLeague', tz: 'Africa/Addis_Ababa' },
  { id: 'dire-dawa', name: 'Dire Dawa, Ethiopia', lat: 9.6009, lng: 41.8501, method: 'MuslimWorldLeague', tz: 'Africa/Addis_Ababa' },
  { id: 'makkah', name: 'Makkah, Saudi Arabia', lat: 21.4225, lng: 39.8262, method: 'UmmAlQura', tz: 'Asia/Riyadh' },
  { id: 'madinah', name: 'Madinah, Saudi Arabia', lat: 24.4672, lng: 39.6111, method: 'UmmAlQura', tz: 'Asia/Riyadh' },
  { id: 'riyadh', name: 'Riyadh, Saudi Arabia', lat: 24.7136, lng: 46.6753, method: 'UmmAlQura', tz: 'Asia/Riyadh' },
  { id: 'cairo', name: 'Cairo, Egypt', lat: 30.0444, lng: 31.2357, method: 'Egyptian', tz: 'Africa/Cairo' },
  { id: 'dubai', name: 'Dubai, UAE', lat: 25.2048, lng: 55.2708, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'istanbul', name: 'Istanbul, Turkey', lat: 41.0082, lng: 28.9784, method: 'Turkey', tz: 'Europe/Istanbul' },
  { id: 'london', name: 'London, UK', lat: 51.5074, lng: -0.1278, method: 'MuslimWorldLeague', tz: 'Europe/London' },
  { id: 'new-york', name: 'New York, USA', lat: 40.7128, lng: -74.006, method: 'NorthAmerica', tz: 'America/New_York' },
  { id: 'toronto', name: 'Toronto, Canada', lat: 43.6532, lng: -79.3832, method: 'NorthAmerica', tz: 'America/Toronto' },
  { id: 'kuala-lumpur', name: 'Kuala Lumpur, Malaysia', lat: 3.139, lng: 101.6869, method: 'Singapore', tz: 'Asia/Kuala_Lumpur' },
  { id: 'jakarta', name: 'Jakarta, Indonesia', lat: -6.2088, lng: 106.8456, method: 'Singapore', tz: 'Asia/Jakarta' },
  { id: 'nairobi', name: 'Nairobi, Kenya', lat: -1.2921, lng: 36.8219, method: 'MuslimWorldLeague', tz: 'Africa/Nairobi' },
  { id: 'mogadishu', name: 'Mogadishu, Somalia', lat: 2.0469, lng: 45.3182, method: 'MuslimWorldLeague', tz: 'Africa/Mogadishu' }
];

export const CALCULATION_METHODS = [
  { id: 'MuslimWorldLeague', label: 'Muslim World League (MWL)' },
  { id: 'Egyptian', label: 'Egyptian General Authority' },
  { id: 'UmmAlQura', label: 'Umm al-Qura (Makkah)' },
  { id: 'NorthAmerica', label: 'ISNA (North America)' },
  { id: 'Karachi', label: 'University of Islamic Sciences, Karachi' },
  { id: 'Dubai', label: 'Dubai' },
  { id: 'Turkey', label: 'Diyanet (Turkey)' },
  { id: 'Singapore', label: 'MUIS (Singapore / SE Asia)' }
];

export const DEFAULT_LOCATION = PRESET_CITIES[0];

export async function getSavedPrayerSettings() {
  try {
    const loc = await db.userSettings.get('prayerLocation');
    const method = await db.userSettings.get('prayerMethod');
    const madhab = await db.userSettings.get('prayerMadhab');

    return {
      location: loc?.value || DEFAULT_LOCATION,
      method: method?.value || loc?.value?.method || 'MuslimWorldLeague',
      madhab: madhab?.value || 'shafi'
    };
  } catch {
    return {
      location: DEFAULT_LOCATION,
      method: 'MuslimWorldLeague',
      madhab: 'shafi'
    };
  }
}

export async function savePrayerSettings({ location, method, madhab }) {
  if (location) await db.userSettings.put({ key: 'prayerLocation', value: location });
  if (method) await db.userSettings.put({ key: 'prayerMethod', value: method });
  if (madhab) await db.userSettings.put({ key: 'prayerMadhab', value: madhab });
}

export function getCalculationParams(methodName = 'MuslimWorldLeague', madhabName = 'shafi') {
  const fn = CalculationMethod[methodName] || CalculationMethod.MuslimWorldLeague;
  const params = fn();
  params.madhab = madhabName === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi;
  return params;
}

export function calculatePrayerSchedule({
  lat,
  lng,
  date = new Date(),
  method = 'MuslimWorldLeague',
  madhab = 'shafi'
}) {
  const coordinates = new Coordinates(lat, lng);
  const params = getCalculationParams(method, madhab);
  const times = new PrayerTimes(coordinates, date, params);

  const list = [
    { key: 'fajr', prayer: Prayer.Fajr, name: 'Fajr', arabic: 'الفجر', time: times.fajr },
    { key: 'sunrise', prayer: Prayer.Sunrise, name: 'Sunrise', arabic: 'الشروق', time: times.sunrise },
    { key: 'dhuhr', prayer: Prayer.Dhuhr, name: 'Dhuhr', arabic: 'الظهر', time: times.dhuhr },
    { key: 'asr', prayer: Prayer.Asr, name: 'Asr', arabic: 'العصر', time: times.asr },
    { key: 'maghrib', prayer: Prayer.Maghrib, name: 'Maghrib', arabic: 'المغرب', time: times.maghrib },
    { key: 'isha', prayer: Prayer.Isha, name: 'Isha', arabic: 'العشاء', time: times.isha }
  ];

  const now = new Date();
  let nextPrayer = times.nextPrayer(now);
  let nextTime = nextPrayer !== Prayer.None ? times.timeForPrayer(nextPrayer) : null;

  // If after Isha, roll over to tomorrow's Fajr
  if (!nextTime) {
    const tomorrow = new Date(date);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowTimes = new PrayerTimes(coordinates, tomorrow, params);
    nextPrayer = Prayer.Fajr;
    nextTime = tomorrowTimes.fajr;
  }

  const nextObj = list.find((p) => p.prayer === nextPrayer) || list[0];
  const currentPrayer = times.currentPrayer(now);
  const qiblaBearing = Qibla(coordinates);

  return {
    list,
    currentPrayer,
    nextPrayer: {
      ...nextObj,
      time: nextTime
    },
    qiblaBearing
  };
}

export function formatPrayerTime(date, timeZone) {
  if (!date || !(date instanceof Date) || Number.isNaN(date.getTime())) return '--:--';
  const opts = { hour: '2-digit', minute: '2-digit' };
  if (timeZone) opts.timeZone = timeZone;
  try {
    return date.toLocaleTimeString([], opts);
  } catch {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}

export function formatCountdown(targetDate, now = new Date()) {
  if (!targetDate) return '00:00:00';
  const diffMs = Math.max(0, targetDate.getTime() - now.getTime());
  const totalSec = Math.floor(diffMs / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}
