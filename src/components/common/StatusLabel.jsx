import React from 'react';

const VARIANTS = {
  success: 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]',
  warning: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  error: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
  info: 'bg-[#F0FDFA] text-[#087F75] border-[#99F6E4]',
  neutral: 'bg-[#F4F6F8] text-[#475569] border-[#DCE3E8]',
};

export function getStatusVariant(status = '') {
  const s = String(status).toLowerCase();
  if (['approved', 'healthy', 'active', 'success', 'completed', 'open for application', 'merged', 'viewed'].includes(s)) {
    return 'success';
  }
  if (['pending', 'pending review', 'needs info', 'paused', 'upcoming', 'under review', 'bidding active', 'skipped'].includes(s)) {
    return 'warning';
  }
  if (['failed', 'rejected', 'closed', 'inactive', 'deactivated', 'error'].includes(s)) {
    return 'error';
  }
  if (['new', 'sale', 'rent'].includes(s)) {
    return 'info';
  }
  return 'neutral';
}

export default function StatusLabel({ status, variant }) {
  const v = variant || getStatusVariant(status);
  return (
    <span className={`inline-block px-2 py-0.5 text-[12px] font-medium border ${VARIANTS[v] || VARIANTS.neutral}`}>
      {status}
    </span>
  );
}
