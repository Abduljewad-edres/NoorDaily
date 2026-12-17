import React, { useState, useEffect } from 'react';
import { Compass, MapPin, Navigation, RefreshCw, CheckCircle2 } from 'lucide-react';
import {
  PRESET_CITIES,
  DEFAULT_LOCATION,
  getSavedPrayerSettings,
  savePrayerSettings,
  calculatePrayerSchedule
} from '../utils/prayerTimes';

export const Qibla = () => {
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [heading, setHeading] = useState(null); // Device compass heading (0 = North)
  const [sensorActive, setSensorActive] = useState(false);
  const [sensorError, setSensorError] = useState('');
  const [locLoading, setLocLoading] = useState(false);

  useEffect(() => {
    getSavedPrayerSettings().then((saved) => {
      setLocation(saved.location);
    });
  }, []);

  const schedule = calculatePrayerSchedule({
    lat: location.lat,
    lng: location.lng
  });

  const qiblaAngle = schedule.qiblaBearing; // Degrees clockwise from true North (0 - 360)

  const handleOrientation = (event) => {
    let compassHeading = null;
    if (typeof event.webkitCompassHeading === 'number') {
      // iOS Safari
      compassHeading = event.webkitCompassHeading;
    } else if (event.alpha !== null) {
      // Android / standard absolute orientation
      compassHeading = (360 - event.alpha) % 360;
    }
    if (compassHeading !== null && !Number.isNaN(compassHeading)) {
      setHeading(compassHeading);
      setSensorActive(true);
    }
  };

  const enableCompass = async () => {
    setSensorError('');
    try {
      if (
        typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission === 'function'
      ) {
        const perm = await DeviceOrientationEvent.requestPermission();
        if (perm !== 'granted') {
          setSensorError('Compass permission was denied.');
          return;
        }
      }
      window.addEventListener('deviceorientationabsolute', handleOrientation, true);
      window.addEventListener('deviceorientation', handleOrientation, true);
      setSensorActive(true);
    } catch {
      setSensorError('Device compass sensor is unavailable on this browser/device. Use the static bearing angle below.');
    }
  };

  useEffect(() => {
    // Auto-attach passive orientation listener on Android/supported devices
    window.addEventListener('deviceorientationabsolute', handleOrientation, true);
    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, []);

  const detectGPS = () => {
    if (!navigator.geolocation) return;
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const gpsLoc = {
          id: 'gps',
          name: `GPS (${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°)`,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };
        setLocation(gpsLoc);
        await savePrayerSettings({ location: gpsLoc });
        setLocLoading(false);
      },
      () => setLocLoading(false),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleCityChange = async (cityId) => {
    const city = PRESET_CITIES.find((c) => c.id === cityId);
    if (!city) return;
    setLocation(city);
    await savePrayerSettings({ location: city });
  };

  // Relative rotation when live compass is active vs static map bearing
  const dialRotation = heading !== null ? -heading : 0;
  const qiblaNeedleRotation = qiblaAngle;
  const diff = heading !== null ? Math.abs(((qiblaAngle - heading + 540) % 360) - 180) : null;
  const isAligned = diff !== null && diff <= 6;

  const getCardinal = (deg) => {
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return dirs[Math.round(deg / 22.5) % 16];
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] to-[#0F766E] p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-1">
          <Compass className="w-4 h-4" />
          <span>Qibla Finder</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          Direction to Al-Kaaba, Makkah
        </h2>
        <p className="text-xs text-emerald-100/85 mt-1 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-amber-300" />
          <span>{location.name}</span>
        </p>
      </div>

      {/* Interactive Compass Card */}
      <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 shadow-sm flex flex-col items-center space-y-6">
        {/* Status Indicator */}
        <div
          className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 transition ${
            isAligned
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-400 dark:bg-emerald-950 dark:text-emerald-300'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}
        >
          {isAligned ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Facing Qibla! ({qiblaAngle.toFixed(1)}° {getCardinal(qiblaAngle)})</span>
            </>
          ) : (
            <span>
              Qibla Bearing: {qiblaAngle.toFixed(1)}° {getCardinal(qiblaAngle)} from True North
            </span>
          )}
        </div>

        {/* SVG Compass Dial */}
        <div className="relative w-72 h-72 flex items-center justify-center">
          {/* Outer Fixed Pointer (Top of Phone) */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 w-3 h-5 bg-[#D4AF37] rounded-b-full shadow" />

          <svg
            viewBox="0 0 240 240"
            className="w-full h-full transition-transform duration-150 ease-out drop-shadow-md"
            style={{ transform: `rotate(${dialRotation}deg)` }}
          >
            {/* Outer Bezel */}
            <circle cx="120" cy="120" r="112" fill="#042F24" stroke="#D4AF37" strokeWidth="4" />
            <circle cx="120" cy="120" r="96" fill="#064E3B" stroke="#10B981" strokeWidth="1" strokeDasharray="3 4" opacity="0.6" />

            {/* Cardinal Markers */}
            <text x="120" y="28" fill="#FCD34D" fontSize="14" fontWeight="bold" textAnchor="middle">N</text>
            <text x="215" y="125" fill="#A7F3D0" fontSize="12" fontWeight="bold" textAnchor="middle">E</text>
            <text x="120" y="220" fill="#A7F3D0" fontSize="12" fontWeight="bold" textAnchor="middle">S</text>
            <text x="25" y="125" fill="#A7F3D0" fontSize="12" fontWeight="bold" textAnchor="middle">W</text>

            {/* Qibla Pointer Group rotated to Qibla Angle */}
            <g transform={`rotate(${qiblaNeedleRotation} 120 120)`}>
              {/* Needle */}
              <polygon points="120,34 112,120 128,120" fill={isAligned ? '#34D399' : '#D4AF37'} />
              <polygon points="120,206 113,120 127,120" fill="#1E293B" opacity="0.7" />
              {/* Kaaba Badge at tip */}
              <rect x="110" y="22" width="20" height="20" rx="4" fill="#111827" stroke="#FCD34D" strokeWidth="2" />
              <line x1="110" y1="28" x2="130" y2="28" stroke="#FCD34D" strokeWidth="2" />
            </g>

            {/* Center Pivot */}
            <circle cx="120" cy="120" r="10" fill="#F8FAF5" stroke="#D4AF37" strokeWidth="3" />
          </svg>
        </div>

        {/* Sensor & City Controls */}
        <div className="w-full max-w-md space-y-3">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={enableCompass}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#043E2F] text-white text-xs font-semibold shadow-sm transition"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{sensorActive && heading !== null ? 'Live Compass Active' : 'Enable Live Compass Sensor'}</span>
            </button>

            <button
              onClick={detectGPS}
              disabled={locLoading}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 text-xs font-semibold transition"
            >
              <Navigation className="w-3.5 h-3.5 text-emerald-600 dark:text-amber-300" />
              <span>{locLoading ? 'Detecting...' : 'Use GPS'}</span>
            </button>
          </div>

          {sensorError && (
            <p className="text-[11px] text-amber-700 dark:text-amber-300 text-center">
              {sensorError}
            </p>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
              Or Select City
            </label>
            <select
              value={location.id}
              onChange={(e) => handleCityChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white outline-none"
            >
              {location.id === 'gps' && <option value="gps">{location.name}</option>}
              {PRESET_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
