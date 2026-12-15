import React from 'react';
import { Eye, MapPin, Phone, Calendar } from 'lucide-react';
import { SOURCE_MAP } from '../../data';
import { formatINR, formatLocation, formatSize } from '../../utils/formatters';
import StatusLabel from '../common/StatusLabel';
import SaveButton from './SaveButton';

export default function ListingCard({ listing, onView, onToggleSave }) {
  const source = SOURCE_MAP[listing.sourceId];

  return (
    <div className="bg-white border border-[#DCE3E8] flex flex-col justify-between hover:border-[#087F75] transition-colors">
      <div>
        <div className="relative h-40 bg-[#E2E8F0] border-b border-[#DCE3E8] overflow-hidden">
          <img
            src={listing.image}
            alt={listing.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 flex items-center gap-1">
            {!listing.isViewed && (
              <span className="px-2 py-0.5 text-[11px] font-semibold bg-[#087F75] text-white border border-[#087F75]">
                NEW
              </span>
            )}
            <span className="px-2 py-0.5 text-[11px] font-medium bg-[#142B38] text-white">
              {listing.transactionType}
            </span>
          </div>
          <div className="absolute top-2 right-2">
            <SaveButton isSaved={listing.isSaved} onToggle={() => onToggleSave(listing.id)} compact />
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#087F75]">
              {source?.shortName || listing.sourceId}
            </span>
            <span className="text-[11px] text-[#64748B] font-mono">{listing.id}</span>
          </div>

          <h3
            onClick={() => onView(listing)}
            className="text-[15px] font-semibold text-[#172B3A] hover:text-[#087F75] cursor-pointer line-clamp-2"
          >
            {listing.title}
          </h3>

          <div className="mt-2 text-[17px] font-bold text-[#142B38]">
            {formatINR(listing.price, listing.transactionType)}
          </div>

          <div className="mt-2.5 space-y-1 text-[12px] text-[#64748B]">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#087F75]" />
              <span className="truncate">{formatLocation(listing.sectorOrVillage, listing.zone)}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>{listing.propertyType}</span>
              <span className="font-medium text-[#172B3A]">{formatSize(listing.size, listing.sizeUnit)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{listing.phone || 'Phone not mentioned'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#F8FAFC] border-t border-[#DCE3E8] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 text-[11px] text-[#64748B]">
          <Calendar className="w-3.5 h-3.5" />
          <span>{listing.capturedDate}</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusLabel status={listing.reviewStatus} />
          <button
            type="button"
            onClick={() => onView(listing)}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#142B38] text-white text-[12px] font-medium hover:bg-[#087F75] cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            Details
          </button>
        </div>
      </div>
    </div>
  );
}
