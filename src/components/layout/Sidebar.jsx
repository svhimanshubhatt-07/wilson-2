import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  Bookmark,
  Megaphone,
  Store,
  Share2,
  Users,
  MessageSquare,
  Send,
  Newspaper,
  Globe,
  Landmark,
  FilePlus2,
  Building2,
  Contact,
  ClipboardCheck,
  GitMerge,
  Activity,
  Settings2,
  UserCog,
  History,
  ChevronDown,
  ChevronRight,
  X,
} from 'lucide-react';
import { NAVIGATION_GROUPS } from '../../data';

const ICON_MAP = {
  LayoutDashboard,
  Layers,
  Bookmark,
  Megaphone,
  Store,
  Share2,
  Users,
  MessageSquare,
  Send,
  Newspaper,
  Globe,
  Landmark,
  FilePlus2,
  Building2,
  Contact,
  ClipboardCheck,
  GitMerge,
  Activity,
  Settings2,
  UserCog,
  History,
};

export default function Sidebar({ collapsed, mobileOpen, onCloseMobile }) {
  const [openGroups, setOpenGroups] = useState({
    overview: true,
    sources: true,
    management: true,
    settings: true,
  });

  const toggleGroup = (id) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderNavContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-[#142B38] text-white select-none">
      {/* Brand Header */}
      <div className="h-14 px-4 border-b border-white/10 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-7 h-7 bg-[#087F75] flex items-center justify-center font-bold text-[14px] shrink-0">
            P
          </div>
          {(!collapsed || isMobile) && (
            <div className="leading-tight truncate">
              <div className="text-[15px] font-bold tracking-tight">Property AI</div>
              <div className="text-[10px] text-[#94A3B8] uppercase tracking-wider">GB Nagar</div>
            </div>
          )}
        </div>
        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1 text-white/70 hover:text-white cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto overscroll-contain no-scrollbar py-3 space-y-2">
        {NAVIGATION_GROUPS.map((group) => {
          const isOpen = openGroups[group.id];
          return (
            <div key={group.id} className="px-2">
              {(!collapsed || isMobile) && (
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  className="w-full flex items-center justify-between px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] hover:text-white cursor-pointer"
                >
                  <span>{group.label}</span>
                  {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                </button>
              )}

              {(isOpen || (collapsed && !isMobile)) && (
                <div className="mt-0.5 space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = ICON_MAP[item.icon] || Layers;
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={() => isMobile && onCloseMobile()}
                        title={collapsed && !isMobile ? item.label : undefined}
                        className={({ isActive }) =>
                          `flex items-center gap-2.5 px-2.5 py-2 text-[13px] transition-colors border-l-2 ${
                            isActive
                              ? 'bg-[#087F75] text-white border-white font-medium'
                              : 'text-[#CBD5E1] border-transparent hover:bg-white/10 hover:text-white'
                          } ${collapsed && !isMobile ? 'justify-center px-0' : ''}`
                        }
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer Note */}
      {(!collapsed || isMobile) && (
        <div className="px-4 py-3 border-t border-white/10 text-[11px] text-[#94A3B8]">
          Demo Prototype · Local Data Only
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 border-r border-[#DCE3E8] transition-all duration-150 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderNavContent(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={onCloseMobile} />
          <div className="relative z-10 w-64 h-full">{renderNavContent(true)}</div>
        </div>
      )}
    </>
  );
}
