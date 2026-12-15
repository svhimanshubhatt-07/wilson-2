import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Drawer({ isOpen, onClose, title, subtitle, children, widthClass = 'max-w-xl' }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="fixed inset-0" onClick={onClose} />
      <div className={`relative z-10 w-full ${widthClass} bg-white border-l border-[#DCE3E8] h-full flex flex-col`}>
        <div className="px-5 py-4 border-b border-[#DCE3E8] bg-[#142B38] text-white flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[17px] font-semibold leading-snug">{title}</h2>
            {subtitle && <p className="text-[12px] text-[#CBD5E1] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}
