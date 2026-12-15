import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { usePropertyAI } from '../../context/PropertyAIContext';

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toastMessage } = usePropertyAI();

  return (
    <div className="h-screen overflow-hidden flex bg-[#F4F6F8] text-[#172B3A]">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header
          onToggleDesktopSidebar={() => setCollapsed((c) => !c)}
          onOpenMobileSidebar={() => setMobileOpen(true)}
        />

        <main className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 lg:p-6">
          <div className="max-w-[1600px] w-full mx-auto">{children}</div>
        </main>
      </div>

      {toastMessage && (
        <div className="fixed bottom-4 right-4 z-50 bg-[#142B38] text-white border-l-4 border-[#087F75] px-4 py-3 text-[13px] max-w-sm">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
