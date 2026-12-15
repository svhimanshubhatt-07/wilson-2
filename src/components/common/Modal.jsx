import React from 'react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-lg' }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="fixed inset-0" onClick={onClose} />
      <div className={`relative z-10 w-full ${maxWidth} bg-white border border-[#DCE3E8] max-h-[90vh] flex flex-col`}>
        <div className="px-5 py-3.5 border-b border-[#DCE3E8] bg-[#142B38] text-white flex items-center justify-between">
          <h3 className="text-[16px] font-semibold">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
