import React from 'react';
import { Inbox } from 'lucide-react';

export default function EmptyState({ title = 'No matching records found', description = 'Try adjusting your search or clearing active filters.', action }) {
  return (
    <div className="bg-white border border-[#DCE3E8] p-10 text-center flex flex-col items-center justify-center">
      <div className="w-12 h-12 bg-[#F4F6F8] border border-[#DCE3E8] flex items-center justify-center mb-3">
        <Inbox className="w-6 h-6 text-[#64748B]" />
      </div>
      <h3 className="text-[16px] font-semibold text-[#172B3A]">{title}</h3>
      <p className="text-[13px] text-[#64748B] mt-1 max-w-md">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
