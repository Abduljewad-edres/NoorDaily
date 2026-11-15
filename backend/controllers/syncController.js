import { UserNote } from '../models/UserNote.js';
import { Bookmark } from '../models/Bookmark.js';
import { TasbihSession } from '../models/TasbihSession.js';

/**
 * Handles bi-directional synchronization between local IndexedDB (Dexie)
 * and MongoDB Atlas for registered users.
 * Avoids duplicates and merges records safely.
 */
export const syncData = async (req, res) => {
  try {
    const userId = req.user._id;
    const { notes = [], bookmarks = [], sessions = [] } = req.body;

    // 1. Process Notes
    for (const note of notes) {
      if (note.title || note.content) {
        await UserNote.findOneAndUpdate(
          { userId, title: note.title },
          {
            userId,
            title: note.title,
            content: note.content,
            category: note.category || 'reflection',
            localId: note.id
          },
          { upsert: true, new: true }
        );
      }
    }

    // 2. Process Bookmarks
    for (const b of bookmarks) {
      await Bookmark.findOneAndUpdate(
        { userId, contentType: b.contentType, contentId: b.contentId },
        {
          userId,
          contentType: b.contentType,
          contentId: b.contentId,
          title: b.title
        },
        { upsert: true, new: true }
      );
    }

    // 3. Process Tasbih Sessions
    for (const s of sessions) {
      if (s.count > 0) {
        await TasbihSession.create({
          userId,
          dhikrName: s.dhikrName,
          count: s.count,
          target: s.target || 33,
          startedAt: s.startedAt,
          completedAt: s.completedAt
        });
      }
    }

    // Return the latest cloud state for this user so client can restore or update
    const cloudNotes = await UserNote.find({ userId });
    const cloudBookmarks = await Bookmark.find({ userId });
    const cloudSessions = await TasbihSession.find({ userId }).sort({ createdAt: -1 }).limit(20);

    res.json({
      success: true,
      syncedAt: new Date(),
      data: {
        notes: cloudNotes,
        bookmarks: cloudBookmarks,
        sessions: cloudSessions
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSyncStatus = async (req, res) => {
  try {
    const userId = req.user._id;
    const notesCount = await UserNote.countDocuments({ userId });
    const bookmarksCount = await Bookmark.countDocuments({ userId });
    const sessionsCount = await TasbihSession.countDocuments({ userId });

    res.json({
      userId,
      syncedCounts: {
        notes: notesCount,
        bookmarks: bookmarksCount,
        sessions: sessionsCount
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

