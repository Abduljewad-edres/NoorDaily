import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { MainLayout } from './layouts/MainLayout';

// Pages
import { Home } from './pages/Home';
import { Tasbih } from './pages/Tasbih';
import { Books } from './pages/Books';
import { Adhkar } from './pages/Adhkar';
import { Guides } from './pages/Guides';
import { Tips } from './pages/Tips';
import { Notes } from './pages/Notes';
import { Favorites } from './pages/Favorites';
import { Settings } from './pages/Settings';
import { Profile } from './pages/Profile';
import { Admin } from './pages/Admin';

export const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="tasbih" element={<Tasbih />} />
              <Route path="books" element={<Books />} />
              <Route path="adhkar" element={<Adhkar />} />
              <Route path="guides" element={<Guides />} />
              <Route path="tips" element={<Tips />} />
              <Route path="notes" element={<Notes />} />
              <Route path="favorites" element={<Favorites />} />
              <Route path="settings" element={<Settings />} />
              <Route path="profile" element={<Profile />} />
              <Route path="admin" element={<Admin />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
