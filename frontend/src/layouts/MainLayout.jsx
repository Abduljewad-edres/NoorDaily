import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { BottomNav } from '../components/common/BottomNav';
import { MoreDrawer } from '../components/common/MoreDrawer';

export const MainLayout = () => {
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF5] dark:bg-[#111827] text-gray-900 dark:text-gray-100 antialiased selection:bg-emerald-600 selection:text-white">
      <Navbar />
      
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-5 pb-24">
        <Outlet />
      </main>

      <BottomNav onOpenMore={() => setMoreOpen(true)} />
      <MoreDrawer isOpen={moreOpen} onClose={() => setMoreOpen(false)} />
    </div>
  );
};

