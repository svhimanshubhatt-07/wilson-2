import React from 'react';

export default function StatCard({ label, value, icon: Icon, accentColor = '#087F75', subtitle, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white border border-[#DCE3E8] border-l-4 p-4 flex items-center justify-between ${
        onClick ? 'cursor-pointer hover:bg-[#F8FAFC] transition-colors' : ''
      }`}
      style={{ borderLeftColor: accentColor }}
    >
      <div>
        <div className="text-[12px] font-medium uppercase tracking-wide text-[#64748B]">{label}</div>
        <div className="text-[28px] font-semibold text-[#172B3A] leading-tight mt-1">{value}</div>
        {subtitle && <div className="text-[12px] text-[#64748B] mt-0.5">{subtitle}</div>}
      </div>
      {Icon && (
        <div className="w-10 h-10 bg-[#F4F6F8] border border-[#DCE3E8] flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" style={{ color: accentColor }} />
        </div>
      )}
    </div>
  );
}
