import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalItems, pageSize = 10, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalItems === 0) return null;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(totalItems, currentPage * pageSize);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-[#DCE3E8] px-4 py-3 text-[13px] text-[#64748B]">
      <div>
        Showing <span className="font-semibold text-[#172B3A]">{start}</span> to{' '}
        <span className="font-semibold text-[#172B3A]">{end}</span> of{' '}
        <span className="font-semibold text-[#172B3A]">{totalItems}</span> records
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="px-2.5 py-1 border border-[#DCE3E8] bg-white text-[#172B3A] disabled:opacity-40 hover:bg-[#F4F6F8] flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          Prev
        </button>
        <span className="px-3 py-1 border border-[#DCE3E8] bg-[#F4F6F8] text-[#172B3A] font-medium">
          Page {currentPage} of {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="px-2.5 py-1 border border-[#DCE3E8] bg-white text-[#172B3A] disabled:opacity-40 hover:bg-[#F4F6F8] flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
