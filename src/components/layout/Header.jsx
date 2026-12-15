import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, RefreshCw, Calendar, Search } from 'lucide-react';
import { ROUTE_TITLES } from '../../data';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { getTodayISTFormatted } from '../../utils/formatters';

export default function Header({ onToggleDesktopSidebar, onOpenMobileSidebar }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { globalSearch, setGlobalSearch, triggerLocalRefresh } = usePropertyAI();

  const pageTitle = ROUTE_TITLES[location.pathname] || 'Property AI';

  const handleGlobalSearchSubmit = (e) => {
    e.preventDefault();
    if (location.pathname !== '/listings') {
      navigate('/listings');
    }
  };

  return (
    <header className="h-14 bg-white border-b border-[#DCE3E8] px-4 flex items-center justify-between gap-3 sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-1.5 border border-[#DCE3E8] text-[#172B3A] hover:bg-[#F4F6F8] cursor-pointer"
          aria-label="Open menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Desktop collapse button */}
        <button
          type="button"
          onClick={onToggleDesktopSidebar}
          className="hidden lg:inline-flex p-1.5 border border-[#DCE3E8] text-[#172B3A] hover:bg-[#F4F6F8] cursor-pointer"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-4 h-4" />
        </button>

        <h1 className="text-[18px] sm:text-[20px] font-semibold text-[#172B3A] truncate">
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-2.5">
        <form onSubmit={handleGlobalSearchSubmit} className="hidden md:flex items-center relative w-64 lg:w-80">
          <Search className="w-4 h-4 text-[#64748B] absolute left-2.5 pointer-events-none" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search Noida, YEIDA, Jewar listings..."
            className="w-full pl-8 pr-3 py-1.5 text-[13px] bg-[#F4F6F8] border border-[#DCE3E8] text-[#172B3A] placeholder-[#64748B] focus:outline-none focus:bg-white focus:border-[#087F75]"
          />
        </form>

        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-[#F4F6F8] border border-[#DCE3E8] text-[12px] text-[#64748B] whitespace-nowrap">
          <Calendar className="w-3.5 h-3.5 text-[#087F75]" />
          <span>{getTodayISTFormatted()} (IST)</span>
        </div>

        <button
          type="button"
          onClick={triggerLocalRefresh}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DCE3E8] text-[13px] font-medium text-[#172B3A] hover:border-[#087F75] hover:text-[#087F75] cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>
    </header>
  );
}
