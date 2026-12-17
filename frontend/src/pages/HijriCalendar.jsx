import React, { useState, useMemo } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Moon, Sparkles, Star } from 'lucide-react';

function getHijriParts(date) {
  try {
    const fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric'
    });
    const parts = fmt.formatToParts(date);
    const day = Number(parts.find((p) => p.type === 'day')?.value || 1);
    const month = Number(parts.find((p) => p.type === 'month')?.value || 1);
    const year = Number(parts.find((p) => p.type === 'year')?.value || 1448);

    const monthName = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      month: 'long'
    }).format(date);

    return { day, month, year, monthName };
  } catch {
    return { day: 1, month: 1, year: 1448, monthName: 'Muharram' };
  }
}

function getIslamicEvent(hMonth, hDay) {
  if (hMonth === 1 && hDay === 1) return { label: 'Hijri New Year', type: 'major' };
  if (hMonth === 1 && hDay === 9) return { label: 'Tasu’a Fasting', type: 'fast' };
  if (hMonth === 1 && hDay === 10) return { label: 'Day of Ashura (Fasting)', type: 'major' };
  if (hMonth === 9 && hDay === 1) return { label: '1st of Ramadan', type: 'major' };
  if (hMonth === 9 && hDay >= 21 && hDay % 2 === 1) return { label: 'Odd Night (Last 10)', type: 'special' };
  if (hMonth === 10 && hDay === 1) return { label: 'Eid al-Fitr', type: 'major' };
  if (hMonth === 12 && hDay >= 1 && hDay <= 8) return { label: 'First 10 Days of Dhul-Hijjah', type: 'special' };
  if (hMonth === 12 && hDay === 9) return { label: 'Day of Arafah (Fasting)', type: 'major' };
  if (hMonth === 12 && hDay === 10) return { label: 'Eid al-Adha', type: 'major' };
  if (hDay === 13 || hDay === 14 || hDay === 15) return { label: 'White Days (Al-Ayyam al-Bid)', type: 'fast' };
  return null;
}

export const HijriCalendar = () => {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today);

  const monthData = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstDay.getDay(); // 0 = Sun
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < startWeekday; i++) {
      cells.push(null);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(viewYear, viewMonth, d);
      const hijri = getHijriParts(dateObj);
      const event = getIslamicEvent(hijri.month, hijri.day);
      const weekday = dateObj.getDay();
      const isSunnahMonThu = weekday === 1 || weekday === 4;
      const isFriday = weekday === 5;
      const isToday =
        dateObj.getDate() === today.getDate() &&
        dateObj.getMonth() === today.getMonth() &&
        dateObj.getFullYear() === today.getFullYear();

      cells.push({
        dateObj,
        gDay: d,
        hijri,
        event,
        isSunnahMonThu,
        isFriday,
        isToday
      });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(
    new Date(viewYear, viewMonth, 15)
  );
  const hijriMonthSpan = useMemo(() => {
    const first = getHijriParts(new Date(viewYear, viewMonth, 1));
    const last = getHijriParts(new Date(viewYear, viewMonth + 1, 0));
    if (first.monthName === last.monthName) {
      return `${first.monthName} ${first.year} AH`;
    }
    return `${first.monthName} – ${last.monthName} ${last.year} AH`;
  }, [viewYear, viewMonth]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectedHijri = getHijriParts(selectedDay);
  const selectedEvent = getIslamicEvent(selectedHijri.month, selectedHijri.day);
  const selectedWeekday = selectedDay.getDay();

  const upcomingEvents = monthData
    .filter((c) => c && (c.event || c.isFriday))
    .filter((c) => c.event)
    .slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] via-[#0F766E] to-[#022C22] p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-1">
          <CalendarDays className="w-4 h-4" />
          <span>Islamic Hijri Calendar</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          {hijriMonthSpan}
        </h2>
        <p className="text-xs text-emerald-100/85 mt-1">
          Track Hijri dates, Sunnah fasting days (White Days, Mondays & Thursdays), Fridays, and Islamic occasions offline.
        </p>
      </div>

      {/* Calendar Card */}
      <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 shadow-sm space-y-4">
        {/* Month Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={prevMonth}
            className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-emerald-50 dark:hover:bg-gray-600 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="text-center">
            <h3 className="font-bold text-base text-gray-900 dark:text-white">{monthLabel}</h3>
            <p className="text-xs font-semibold text-[#064E3B] dark:text-[#D4AF37]">{hijriMonthSpan}</p>
          </div>

          <button
            onClick={nextMonth}
            className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-emerald-50 dark:hover:bg-gray-600 transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Day Headings */}
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-gray-500 dark:text-gray-400">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className={`py-1 ${d === 'Fri' ? 'text-[#064E3B] dark:text-[#D4AF37]' : ''}`}>
              {d}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {monthData.map((cell, idx) => {
            if (!cell) return <div key={`empty-${idx}`} />;

            const isSelected =
              cell.dateObj.getDate() === selectedDay.getDate() &&
              cell.dateObj.getMonth() === selectedDay.getMonth() &&
              cell.dateObj.getFullYear() === selectedDay.getFullYear();

            return (
              <button
                key={cell.gDay}
                onClick={() => setSelectedDay(cell.dateObj)}
                className={`relative p-1.5 sm:p-2 rounded-2xl border text-center transition flex flex-col items-center justify-between min-h-[54px] ${
                  cell.isToday
                    ? 'bg-[#064E3B] text-white border-[#D4AF37] shadow-md'
                    : isSelected
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-gray-900 dark:text-white'
                    : cell.event?.type === 'major'
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700'
                    : 'bg-gray-50/70 dark:bg-gray-900/40 border-gray-100 dark:border-gray-700/60 hover:border-emerald-400'
                }`}
              >
                <span className="text-[11px] font-bold">{cell.gDay}</span>
                <span
                  className={`text-[10px] font-semibold ${
                    cell.isToday ? 'text-[#D4AF37]' : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {cell.hijri.day}
                </span>

                {/* Indicator Dots */}
                <div className="flex gap-0.5 mt-0.5">
                  {cell.event && (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" title={cell.event.label} />
                  )}
                  {cell.isSunnahMonThu && (
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500" title="Sunnah Fasting Day" />
                  )}
                  {cell.isFriday && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" title="Jumu'ah" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-gray-100 dark:border-gray-700 text-[11px] text-gray-600 dark:text-gray-300">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> White Days (13-15) / Occasions
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500" /> Sunnah Mon & Thu Fasting
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Friday (Jumu’ah)
          </span>
        </div>
      </div>

      {/* Selected Day Info */}
      <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase text-emerald-700 dark:text-[#D4AF37]">
            Selected Date Details
          </span>
          <Moon className="w-4 h-4 text-[#D4AF37]" />
        </div>
        <h4 className="font-bold text-lg text-gray-900 dark:text-white">
          {selectedHijri.day} {selectedHijri.monthName} {selectedHijri.year} AH
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Gregorian: {selectedDay.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {selectedEvent && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200 text-xs font-bold">
              <Star className="w-3.5 h-3.5" /> {selectedEvent.label}
            </span>
          )}
          {(selectedWeekday === 1 || selectedWeekday === 4) && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-teal-100 text-teal-900 dark:bg-teal-900/50 dark:text-teal-200 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" /> Sunnah Voluntary Fasting Day ({selectedWeekday === 1 ? 'Monday' : 'Thursday'})
            </span>
          )}
          {selectedWeekday === 5 && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200 text-xs font-bold">
              Jumu’ah (Read Surah Al-Kahf & send Salawat)
            </span>
          )}
        </div>
      </div>

      {/* Month Highlights */}
      {upcomingEvents.length > 0 && (
        <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 space-y-3">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white">
            Islamic Highlights This Month
          </h3>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {upcomingEvents.map((c) => (
              <div key={c.gDay} className="py-2.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-gray-800 dark:text-gray-200">{c.event.label}</span>
                <span className="text-emerald-700 dark:text-[#D4AF37] font-bold">
                  {c.hijri.day} {c.hijri.monthName} ({c.dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
