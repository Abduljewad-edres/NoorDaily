# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

# Project Name: NoorDaily
## Subtitle: Your Islamic Daily Companion

**Project Type:** Hybrid Islamic Lifestyle Platform  
**Initial Platform:** Progressive Web Application (PWA)  
**Future Platform:** Android Application (APK)  
**Architecture:** Hybrid Offline-First Application  
**Development Approach:** Full-Stack Development  
**Document Version:** 1.0

---

# 1. INTRODUCTION

## 1.1 Project Overview

NoorDaily is a modern Islamic daily companion designed to help Muslims practice their religion, remember Allah, access essential Islamic knowledge, and maintain beneficial daily Islamic habits through one convenient digital platform.

The application combines Islamic remembrance tools, educational resources, visual Islamic guidance, and personal organization features in a single, user-friendly environment.

NoorDaily will initially be developed as a Progressive Web Application (PWA), allowing users to install it directly from their browsers without downloading an APK.

The application will follow a hybrid architecture, supporting both offline usage without registration and optional registered accounts with cloud synchronization.

In the future, the application will be converted into an Android application using Capacitor without rebuilding the entire system.

## 1.2 Project Vision

To create a reliable, accessible, and beautiful Islamic digital companion that helps Muslims integrate Islamic practices and knowledge into their everyday lives.

## 1.3 Project Objectives

The main objectives are:

1. Provide an easy-to-use digital Tasbih counter.
2. Offer essential Islamic books written in Arabic.
3. Provide Islamic educational images and visual guides.
4. Provide daily Adhkar and supplications.
5. Share useful Islamic tips and reminders.
6. Allow users to save personal Islamic notes.
7. Support multiple languages.
8. Enable offline access to essential application content.
9. Allow optional account registration and cloud synchronization.
10. Create a scalable architecture that supports future Android development.

## 1.4 Target Users

- Muslims seeking daily Islamic guidance.
- Individuals learning and practicing Islam.
- Students interested in Islamic knowledge.
- People who want convenient access to Adhkar and Tasbih.
- Arabic readers.
- Users who prefer Islamic content in English, Amharic, or Afaan Oromoo.

---

# 2. SYSTEM SCOPE

NoorDaily will contain the following main modules:

1. Home Dashboard
2. Digital Tasbih
3. Islamic Books Library
4. Islamic Images and Visual Guides
5. Daily Adhkar
6. Islamic Tips and Reminders
7. Personal Notes
8. Bookmarks and Favorites
9. User Accounts and Synchronization
10. Settings and Personalization
11. Administration Dashboard

The system must be modular so that new Islamic learning resources and features can be added in the future.

---

# 3. FUNCTIONAL REQUIREMENTS

## 3.1 Home Dashboard

The dashboard is the main entry point of the application.

It should provide:

- Welcome section.
- Current date.
- Islamic date when a reliable Hijri date source is available.
- Quick access to Tasbih.
- Daily Adhkar.
- Islamic Books.
- Islamic Images.
- Islamic Tips.
- Recently accessed content.
- Favorite content shortcuts.
- Daily Islamic reminder.
- Navigation menu.

The dashboard must have an attractive Islamic-inspired design with a clean layout.

## 3.2 Digital Tasbih Counter

The Tasbih module allows users to count their daily Dhikr digitally.

### Features

- Large central counting button.
- Current count display.
- Increment counter by one when tapped.
- Reset counter.
- Undo the previous count.
- Set a personal counting target.
- Display progress toward the target.
- Provide common Dhikr options.
- Allow users to create custom Dhikr.
- Save counting sessions.
- Display previous counting history.
- Allow users to continue an unfinished session.
- Provide optional vibration feedback where supported.
- Provide optional sound feedback.
- Support offline counting.

### Example Dhikr

- SubhanAllah.
- Alhamdulillah.
- Allahu Akbar.
- Astaghfirullah.
- La ilaha illa Allah.
- Custom Dhikr.

The counter must remain functional without internet connectivity or account registration.

## 3.3 Islamic Books Library

This module provides a collection of basic Islamic books that help Muslims understand and practice Islam in everyday life.

### Features

- Display available books.
- Book cover images.
- Book title.
- Author's name.
- Short description.
- Category classification.
- Search books.
- Filter by category.
- Read books inside the application.
- Navigate between chapters.
- Navigate between pages or sections.
- Bookmark important sections.
- Save reading progress.
- Continue reading from the last position.
- Support Arabic text rendering.
- Support right-to-left (RTL) layout.
- Allow offline access to downloaded or preloaded books.

### Initial Book Categories

1. Islamic Beliefs (Aqeedah).
2. Purification (Taharah).
3. Prayer (Salah).
4. Fasting (Sawm).
5. Daily Islamic Manners.
6. Islamic Supplications.
7. Basic Islamic Knowledge.
8. Stories of the Prophets.

### Content Requirements

- Books must be written in Arabic.
- Content must come from reliable Islamic sources.
- Copyright and distribution permissions must be respected.
- Each book should contain appropriate source and author information.
- Religious content must be reviewed before publication.

## 3.4 Islamic Images and Visual Guides

This module provides educational Islamic images that help users understand and remember important Islamic practices.

### Features

- Display images in an organized gallery.
- Categorize images.
- Open images in full-screen view.
- Zoom images.
- Save images to favorites.
- Download images where permitted.
- Share images.
- Search images by title or category.
- Provide image descriptions.

### Initial Image Categories

1. How to Perform Salah.
2. Wudu (Ablution).
3. Islamic Daily Practices.
4. Islamic Manners.
5. Islamic Supplications.
6. Islamic Educational Illustrations.
7. Important Islamic Reminders.

Images must be clear, accurate, respectful, and educational.

Any visual guidance involving religious practices must be reviewed for accuracy before publication.

## 3.5 Daily Adhkar and Supplications

This module provides essential daily Islamic remembrance and supplications.

### Features

- Morning Adhkar.
- Evening Adhkar.
- After-Salah Adhkar.
- Before Sleeping Adhkar.
- After Waking Up Adhkar.
- Eating and Drinking Supplications.
- Entering and Leaving the House Supplications.
- Travel Supplications.
- Other commonly used authentic supplications.

### Each Adhkar Entry Should Include

- Arabic text.
- Transliteration where appropriate.
- Translation.
- Reference or source.
- Recommended repetition count where established.
- Counter for repeated recitation.
- Favorite/bookmark option.

Users must be able to access previously downloaded or preloaded Adhkar offline.

## 3.6 Islamic Tips and Reminders

This section provides short, useful Islamic reminders for everyday life.

### Features

- Daily Islamic tips.
- Short Islamic reminders.
- Good manners and behavior.
- Family and social responsibilities.
- Personal discipline.
- Islamic lifestyle guidance.
- Short educational information.
- Save reminders to favorites.
- Share reminders.
- Display a different reminder on the dashboard.

Religious quotations and rulings must have reliable references.

## 3.7 Personal Notes

This feature allows users to write and organize personal notes.

### Features

- Create a note.
- Edit a note.
- Delete a note.
- Add a note title.
- Add note content.
- Search notes.
- Organize notes.
- Save notes locally.
- Synchronize notes when logged in.
- Access notes offline.

Examples include:

- Important Islamic lessons.
- Personal religious goals.
- Notes from Islamic books.
- Personal reminders.
- Things to learn.

## 3.8 Bookmarks and Favorites

Users should be able to save useful content for quick access.

### Supported Content

- Books.
- Book sections.
- Adhkar.
- Islamic images.
- Islamic tips.

Users must be able to add and remove favorites easily.

## 3.9 User Authentication

Registration is optional.

Users must be able to use the main application without creating an account.

### Guest Mode

Guest users can:

- Use Tasbih.
- Read available books.
- Access Adhkar.
- View Islamic images.
- Read Islamic tips.
- Create personal notes.
- Save bookmarks.
- Use supported offline features.

Guest data must be stored locally on the device.

### Registered Mode

Registered users can:

- Create an account.
- Log in.
- Log out.
- Manage their profiles.
- Synchronize personal data.
- Access their saved information from supported devices.
- Restore synchronized information after changing devices.

Registration must never be required for basic Islamic features.

## 3.10 Cloud Synchronization

The application must support optional synchronization.

When an internet connection is available:

- Guest users can optionally create accounts.
- Local information can be synchronized to their accounts.
- Registered users can retrieve their saved information.
- Changes can be synchronized between devices.
- Conflicts between local and cloud data must be handled safely.

The application must not lose locally saved information when the internet connection is unavailable.

---

# 4. ADMINISTRATION DASHBOARD

The system must include an administration dashboard for managing application content.

## 4.1 Administrator Capabilities

The administrator can:

- Log in securely.
- View dashboard statistics.
- Add Islamic books.
- Edit books.
- Delete books.
- Manage book categories.
- Upload Islamic images.
- Edit image information.
- Manage image categories.
- Add daily Adhkar.
- Edit and manage Adhkar.
- Add Islamic tips.
- Edit and delete tips.
- Manage translations.
- Review content before publication.
- Manage users.
- Publish and unpublish content.
- Manage application information.

## 4.2 Content Management

All published religious content must be reviewed before becoming publicly available.

The administration dashboard should maintain the following information:

- Content title.
- Content category.
- Content description.
- Content source.
- Author or contributor.
- Language.
- Publication status.
- Creation date.
- Last updated date.

The system should maintain administrative activity logs for important content changes.

---

# 5. SYSTEM USERS AND ROLES

The system will support three main roles.

### 1. Guest User

- Uses the application without registration.
- Accesses essential features.
- Stores personal information locally.

### 2. Registered User

- Uses all guest features.
- Synchronizes personal data.
- Accesses the account across supported devices.
- Manages personal information.

### 3. Administrator

- Manages Islamic content.
- Manages categories.
- Manages users.
- Controls publication.
- Monitors application activity.

The administrator role must be protected against unauthorized access.

---

# 6. MULTILINGUAL SUPPORT

NoorDaily must initially support three languages:

1. English.
2. Arabic.
3. Amharic.
4. Afaan Oromoo.

### Language Requirements

- Users can change the application language through settings.
- Arabic must support proper RTL text direction.
- English, Amharic, and Afaan Oromoo must support LTR layouts.
- Navigation labels must be translated.
- Interface messages must be translated.
- Content translations should be managed independently from the original Arabic content.
- Arabic religious texts must remain accurate and must not be automatically altered through translation.

The application must support switching languages without requiring users to reinstall it.

---

# 7. HYBRID OFFLINE-FIRST ARCHITECTURE

This is one of the most important requirements of NoorDaily.

The application must operate in two connected environments.

## 7.1 Offline Environment

Users must be able to access essential features without an internet connection.

Offline features include:

- Tasbih counting.
- Preloaded Islamic books.
- Downloaded books.
- Preloaded Adhkar.
- Saved Islamic images.
- Saved Islamic tips.
- Personal notes.
- Bookmarks.
- Reading progress.
- Local user preferences.

Data must be stored securely on the device.

## 7.2 Online Environment

When the internet is available, the application can:

- Synchronize registered user information.
- Retrieve newly published content.
- Download additional books and images.
- Update Islamic reminders.
- Synchronize notes and bookmarks.
- Retrieve account information.
- Receive application updates.

## 7.3 Synchronization Rules

- Offline changes must be preserved.
- Synchronization must happen when connectivity returns.
- The system must avoid duplicate records.
- Conflicting changes must be handled safely.
- Important user information must not be silently overwritten.
- Users should receive clear synchronization status information.

---

# 8. NON-FUNCTIONAL REQUIREMENTS

## 8.1 Performance

- The application should load quickly.
- Navigation should be smooth.
- The Tasbih counter should respond immediately.
- Images should be optimized.
- Large books should load efficiently.
- Database operations should be optimized.

## 8.2 Usability

- Simple navigation.
- Clean interface.
- Clear typography.
- Easy-to-understand icons.
- Accessible buttons.
- Consistent layouts.
- Comfortable Arabic reading experience.

## 8.3 Responsiveness

The application must work properly on:

- Android phones.
- iPhones.
- Tablets.
- Desktop computers.
- Laptops.

## 8.4 Security

- Passwords must be securely hashed.
- Authentication must use secure mechanisms.
- Administrative routes must be protected.
- User data must not be exposed to other users.
- API endpoints must be validated.
- File uploads must be validated.
- Sensitive information must be protected.

## 8.5 Reliability

- Local information must survive application restarts.
- The Tasbih counter must not randomly reset.
- Offline functionality must work reliably.
- Synchronization failures must not destroy user data.

## 8.6 Accessibility

- Readable font sizes.
- Good color contrast.
- Clear interactive elements.
- Support for Arabic RTL.
- Easy-to-use mobile navigation.

---

# 9. USER INTERFACE AND DESIGN REQUIREMENTS

NoorDaily must have a modern, elegant, peaceful Islamic visual identity.

## 9.1 Design Direction

The interface should combine:

- Modern minimalism.
- Islamic geometric patterns.
- Elegant typography.
- Subtle decorative elements.
- Soft shadows.
- Smooth transitions.
- Carefully selected colors.

## 9.2 Suggested Color Palette

Primary: Deep Emerald Green (#064E3B)

Secondary: Islamic Green (#0F766E)

Accent: Soft Gold (#D4AF37)

Background: Warm Off-White (#F8FAF5)

Dark Background: Deep Charcoal (#111827)

Text: Dark Slate (#1F2937)

## 9.3 Navigation Structure

Main navigation should provide access to:

1. Home.
2. Tasbih.
3. Books.
4. Adhkar.
5. Images.
6. More.

The More section should contain:

- Islamic Tips.
- Personal Notes.
- Favorites.
- Settings.
- Profile.

On mobile devices, navigation should be optimized for comfortable one-handed use.

---

# 10. TECHNOLOGY STACK

The project will use the following technologies.

## 10.1 Frontend

- React.js.
- Vite.
- Tailwind CSS.
- React Router.
- i18next for multilingual support.
- IndexedDB using Dexie.js.
- Service Workers.
- PWA installation support.

## 10.2 Backend

- Node.js.
- Express.js.
- REST API architecture.
- JWT-based authentication.

## 10.3 Database

- MongoDB Atlas.
- Mongoose ODM.

## 10.4 Offline Storage

- IndexedDB.
- Dexie.js.
- Service Worker caching.
- Local application settings storage.

## 10.5 Future Android Development

- Capacitor.

Capacitor will allow the existing web application to be packaged as an Android application in the future.

The architecture should avoid unnecessary platform-specific dependencies.

---

# 11. DATABASE REQUIREMENTS

The MongoDB database should contain the following main collections.

## 11.1 Users

Fields:

- _id
- fullName
- email
- passwordHash
- preferredLanguage
- profileImage
- createdAt
- updatedAt

## 11.2 Books

Fields:

- _id
- title
- author
- description
- coverImage
- category
- language
- content
- source
- downloadable
- published
- createdAt
- updatedAt

## 11.3 BookCategories

Fields:

- _id
- name
- description
- createdAt

## 11.4 Adhkar

Fields:

- _id
- title
- arabicText
- transliteration
- translations
- reference
- repetitionCount
- category
- published
- createdAt

## 11.5 IslamicImages

Fields:

- _id
- title
- description
- imageUrl
- category
- source
- published
- createdAt

## 11.6 IslamicTips

Fields:

- _id
- title
- content
- reference
- language
- published
- createdAt

## 11.7 UserNotes

Fields:

- _id
- userId
- title
- content
- createdAt
- updatedAt

## 11.8 Bookmarks

Fields:

- _id
- userId
- contentType
- contentId
- createdAt

## 11.9 TasbihSessions

Fields:

- _id
- userId
- dhikrName
- count
- target
- startedAt
- completedAt

## 11.10 ReadingProgress

Fields:

- _id
- userId
- bookId
- chapterId
- lastPosition
- updatedAt

## 11.11 AdminLogs

Fields:

- _id
- adminId
- action
- contentType
- contentId
- createdAt

Guest information should be stored locally and must not require a database user record.

---

# 12. API REQUIREMENTS

The backend should provide organized REST API endpoints.

## Authentication

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- POST /api/auth/logout

## Books

- GET /api/books
- GET /api/books/:id
- POST /api/books
- PUT /api/books/:id
- DELETE /api/books/:id

## Adhkar

- GET /api/adhkar
- GET /api/adhkar/:id
- POST /api/adhkar
- PUT /api/adhkar/:id
- DELETE /api/adhkar/:id

## Images

- GET /api/images
- GET /api/images/:id
- POST /api/images
- PUT /api/images/:id
- DELETE /api/images/:id

## Islamic Tips

- GET /api/tips
- GET /api/tips/:id
- POST /api/tips
- PUT /api/tips/:id
- DELETE /api/tips/:id

## User Data

- GET /api/users/profile
- PUT /api/users/profile
- GET /api/users/notes
- POST /api/users/notes
- PUT /api/users/notes/:id
- DELETE /api/users/notes/:id

## Synchronization

- POST /api/sync
- GET /api/sync

All administrative endpoints must require administrator authorization.

---

# 13. SYSTEM ARCHITECTURE

The application should follow a modular full-stack architecture.

Frontend:
React + Vite + Tailwind CSS

Offline Layer:
Service Worker + IndexedDB + Dexie.js

Backend:
Node.js + Express.js

Database:
MongoDB Atlas

Authentication:
JWT

Future Mobile Packaging:
Capacitor

The frontend should communicate with the backend through REST APIs.

Essential content should be available locally, while registered user information and updated content can be synchronized with the cloud.

The system must separate presentation, business logic, data management, and API communication.

---

# 14. PROJECT DIRECTORY STRUCTURE

Use a professional and scalable folder structure.

noordaily/
│
├── frontend/
│   ├── public/
│   │   ├── icons/
│   │   ├── images/
│   │   ├── books/
│   │   └── manifest.json
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── features/
│   │   │   ├── tasbih/
│   │   │   ├── books/
│   │   │   ├── adhkar/
│   │   │   ├── images/
│   │   │   ├── tips/
│   │   │   ├── notes/
│   │   │   └── favorites/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── database/
│   │   ├── localization/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── uploads/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── documentation/
│   └── SRS.md
│
└── README.md

The structure can be extended as development progresses.

---

# 15. DEVELOPMENT PHASES

Development should follow these phases.

## Phase 1: Project Foundation

- Initialize React and Vite.
- Configure Tailwind CSS.
- Configure React Router.
- Establish the design system.
- Configure PWA functionality.
- Set up the project structure.

## Phase 2: Core Frontend

- Build the home dashboard.
- Build the main navigation.
- Build the Tasbih interface.
- Build the books library.
- Build the images gallery.
- Build the Adhkar section.
- Build the Islamic tips section.
- Build personal notes.
- Build favorites.

## Phase 3: Offline Functionality

- Configure Service Workers.
- Implement IndexedDB.
- Implement local data storage.
- Implement offline book access.
- Implement offline Tasbih.
- Implement offline notes.
- Implement offline bookmarks.
- Test offline functionality.

## Phase 4: Backend Development

- Initialize Express.js.
- Connect MongoDB Atlas.
- Create database models.
- Implement authentication.
- Implement REST APIs.
- Implement administration APIs.
- Implement content management.

## Phase 5: Hybrid Synchronization

- Implement optional account registration.
- Implement local-to-cloud synchronization.
- Implement cloud-to-local synchronization.
- Handle synchronization conflicts.
- Test account restoration on another device.

## Phase 6: Multilingual Support

- Implement English.
- Implement Arabic.
- Implement Amharic.
- Implement Afaan Oromoo.
- Implement RTL and LTR layouts.
- Test all translations.

## Phase 7: Administration Dashboard

- Build admin authentication.
- Build dashboard statistics.
- Implement book management.
- Implement image management.
- Implement Adhkar management.
- Implement Islamic tips management.
- Implement content publication controls.

## Phase 8: Testing and Optimization

- Test all features.
- Test offline functionality.
- Test synchronization.
- Test mobile responsiveness.
- Test Arabic rendering.
- Test security.
- Optimize performance.
- Fix identified bugs.

## Phase 9: Deployment

- Deploy the frontend.
- Deploy the backend.
- Configure MongoDB Atlas.
- Configure environment variables.
- Test the production application.
- Enable PWA installation.

## Phase 10: Future Android Application

- Integrate Capacitor.
- Configure Android project.
- Add application icons and splash screen.
- Test Android functionality.
- Generate APK.
- Prepare future Play Store publication.

---

# 16. TESTING REQUIREMENTS

The following scenarios must be tested.

1. A guest can use the Tasbih without registration.
2. Tasbih counts remain saved after closing and reopening the application.
3. A user can reset and undo a count.
4. A user can set a counting target.
5. Users can open available books.
6. Arabic books display correctly from right to left.
7. Users can save reading progress.
8. Users can access available offline books without internet.
9. Users can view and save Islamic images.
10. Users can read Adhkar offline.
11. Users can create, edit, and delete personal notes.
12. Users can save and remove favorites.
13. Language switching works correctly.
14. Guest data remains available after restarting the application.
15. Registered users can synchronize their information.
16. Synchronization does not duplicate or silently overwrite data.
17. Administrators can manage published content.
18. Unauthorized users cannot access administrative functions.
19. The application works on mobile and desktop.
20. The PWA can be installed successfully.

---

# 17. FUTURE ENHANCEMENTS

The following features are outside the initial mandatory development scope but may be introduced later.

- Prayer time notifications.
- Qibla direction.
- Quran reading module.
- Quran audio recitation.
- Islamic calendar.
- Advanced Islamic learning courses.
- Daily worship habit tracker.
- Customizable notifications.
- Additional Islamic books.
- More languages.
- Android and iOS applications.

These enhancements must not delay the initial core application.

---

# 18. PROJECT CONSTRAINTS

1. The first deliverable must be a Progressive Web Application.
2. The application must not require APK installation initially.
3. Android APK development will be a future phase.
4. The application must support guest usage.
5. Account registration must remain optional.
6. Essential functionality must work offline.
7. MongoDB Atlas will be used as the cloud database.
8. Arabic books must retain their original Arabic text.
9. Religious content must use reliable sources.
10. The system must be responsive on mobile and desktop.
11. The project must use modular and maintainable code.
12. The architecture must support future expansion.

---

# 19. FINAL ACCEPTANCE CRITERIA

NoorDaily will be considered ready for its initial release when:

- All mandatory modules are implemented.
- Guest users can use the application without registration.
- Tasbih works correctly offline.
- Essential books and Adhkar are accessible offline.
- Users can view Islamic images and educational content.
- Personal notes and bookmarks work.
- English, Arabic, Amharic, and Afaan Oromoo are supported in the interface.
- Arabic RTL rendering works correctly.
- Registered users can synchronize supported personal information.
- The administration dashboard works.
- The application is responsive.
- The PWA can be installed from a supported browser.
- Security and functional testing have been completed.

---

# 20. CONCLUSION

NoorDaily aims to become a comprehensive Islamic daily companion that combines remembrance, Islamic education, visual guidance, and personal organization in one accessible platform.

Its hybrid offline-first architecture ensures that users can benefit from essential features even without internet access, while optional accounts provide synchronization and continuity across devices.

Starting as a Progressive Web Application and later expanding into an Android application will allow the platform to grow without requiring a complete redevelopment.

The ultimate goal is to make authentic Islamic knowledge and beneficial daily practices more accessible, organized, and convenient for Muslims everywhere.

**PROJECT NAME: NoorDaily**

**TAGLINE: Your Islamic Daily Companion.**

