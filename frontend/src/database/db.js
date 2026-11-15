import Dexie from 'dexie';

export const db = new Dexie('NoorDailyDB');

db.version(1).stores({
  tasbihSessions: '++id, dhikrName, count, target, startedAt, completedAt, synced',
  customDhikr: '++id, arabicText, transliteration, translation, defaultTarget',
  notes: '++id, title, content, category, createdAt, updatedAt, synced',
  bookmarks: '++id, contentType, contentId, title, createdAt, synced',
  readingProgress: '++id, bookId, chapterId, lastPosition, updatedAt, synced',
  cachedBooks: 'id, title, author, category, language, downloadedAt',
  cachedAdhkar: 'id, title, category, repetitionCount',
  cachedImages: 'id, title, category',
  cachedTips: 'id, title, category, language',
  userSettings: 'key, value'
});

export default db;

