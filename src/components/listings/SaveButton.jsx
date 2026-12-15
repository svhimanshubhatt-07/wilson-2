import React from 'react';
import { Bookmark } from 'lucide-react';

export default function SaveButton({ isSaved, onToggle, compact = false }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      title={isSaved ? 'Remove from Saved Properties' : 'Save Property'}
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[12px] font-medium cursor-pointer transition-colors ${
        isSaved
          ? 'bg-[#087F75] text-white border-[#087F75]'
          : 'bg-white text-[#172B3A] border-[#DCE3E8] hover:border-[#087F75] hover:text-[#087F75]'
      }`}
    >
      <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
      {!compact && <span>{isSaved ? 'Saved' : 'Save'}</span>}
    </button>
  );
}
