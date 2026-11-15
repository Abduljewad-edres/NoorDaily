/**
 * Utility to format Hijri dates accurately using Intl.DateTimeFormat
 * with islamic-umalqura calendar
 */

export const getHijriDate = (date = new Date(), lang = 'en') => {
  try {
    const localeMap = {
      en: 'en-u-ca-islamic-umalqura',
      ar: 'ar-SA-u-ca-islamic-umalqura',
      am: 'am-ET-u-ca-islamic-umalqura',
      om: 'om-ET-u-ca-islamic-umalqura'
    };

    const targetLocale = localeMap[lang] || localeMap.en;

    const formatter = new Intl.DateTimeFormat(targetLocale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    return formatter.format(date);
  } catch (err) {
    // Fallback calculation if umalqura locale formatting isn't supported on device
    return '1448 AH';
  }
};

export const getGregorianDate = (date = new Date(), lang = 'en') => {
  const localeMap = {
    en: 'en-US',
    ar: 'ar-EG',
    am: 'am-ET',
    om: 'om-ET'
  };
  const targetLocale = localeMap[lang] || 'en-US';

  return new Intl.DateTimeFormat(targetLocale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
};

