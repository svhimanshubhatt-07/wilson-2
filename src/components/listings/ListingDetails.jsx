import React from 'react';
import { MapPin, Phone, User, Calendar, Tag, ExternalLink, Building2 } from 'lucide-react';
import Drawer from '../common/Drawer';
import StatusLabel from '../common/StatusLabel';
import SaveButton from './SaveButton';
import { SOURCE_MAP } from '../../data';
import { formatINR, formatLocation, formatSize } from '../../utils/formatters';

export default function ListingDetails({ listing, isOpen, onClose, onToggleSave }) {
  if (!listing) return null;
  const source = SOURCE_MAP[listing.sourceId];

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={listing.title}
      subtitle={`${listing.id} · ${source?.name || listing.sourceId}`}
    >
      <div className="space-y-5">
        <div className="border border-[#DCE3E8] bg-[#F4F6F8]">
          <img
            src={listing.image}
            alt={listing.title}
            className="w-full h-48 object-cover border-b border-[#DCE3E8]"
          />
          <div className="p-3 flex items-center justify-between bg-white">
            <div>
              <div className="text-[11px] uppercase text-[#64748B] font-semibold">Asking Price</div>
              <div className="text-[20px] font-bold text-[#142B38]">
                {formatINR(listing.price, listing.transactionType)}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <StatusLabel status={listing.isViewed ? 'Viewed' : 'New'} />
              <StatusLabel status={listing.reviewStatus} />
              <SaveButton isSaved={listing.isSaved} onToggle={() => onToggleSave(listing.id)} />
            </div>
          </div>
        </div>

        {/* Key Facts Grid */}
        <div className="grid grid-cols-2 gap-3 bg-[#F8FAFC] border border-[#DCE3E8] p-3.5 text-[13px]">
          <div>
            <div className="text-[11px] text-[#64748B] uppercase">Location</div>
            <div className="font-medium text-[#172B3A] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-[#087F75]" />
              {formatLocation(listing.sectorOrVillage, listing.zone)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B] uppercase">Property Type</div>
            <div className="font-medium text-[#172B3A] flex items-center gap-1 mt-0.5">
              <Tag className="w-3.5 h-3.5 text-[#087F75]" />
              {listing.propertyType} ({listing.transactionType})
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B] uppercase">Property Size</div>
            <div className="font-medium text-[#172B3A] mt-0.5">
              {formatSize(listing.size, listing.sizeUnit)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B] uppercase">Project / Society</div>
            <div className="font-medium text-[#172B3A] flex items-center gap-1 mt-0.5">
              <Building2 className="w-3.5 h-3.5 text-[#087F75]" />
              {listing.project || 'Independent / Not specified'}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B] uppercase">Published Date</div>
            <div className="font-medium text-[#172B3A] flex items-center gap-1 mt-0.5">
              <Calendar className="w-3.5 h-3.5 text-[#64748B]" />
              {listing.publishedDate || 'Not mentioned'}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B] uppercase">Captured Date</div>
            <div className="font-medium text-[#172B3A] flex items-center gap-1 mt-0.5">
              <Calendar className="w-3.5 h-3.5 text-[#087F75]" />
              {listing.capturedDate}
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border border-[#DCE3E8] p-3.5">
          <h4 className="text-[13px] font-semibold uppercase tracking-wide text-[#64748B] mb-2">
            Contact Details (Masked Demo)
          </h4>
          <div className="flex items-center justify-between text-[13px]">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-[#087F75]" />
              <span className="font-semibold text-[#172B3A]">{listing.contactName || 'Not mentioned'}</span>
              <span className="text-[12px] text-[#64748B]">({listing.contactRole || 'Unknown'})</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[#142B38]">
              <Phone className="w-3.5 h-3.5 text-[#087F75]" />
              {listing.phone || 'Phone missing'}
            </div>
          </div>
        </div>

        {/* Original Ad / Hindi Content */}
        <div className="border border-[#DCE3E8] p-3.5 space-y-2">
          <h4 className="text-[13px] font-semibold uppercase tracking-wide text-[#64748B]">
            Advertisement / Original Content
          </h4>
          {listing.hindiText && (
            <p className="text-[13px] text-[#172B3A] bg-[#FFFBEB] border border-[#FDE68A] p-2.5">
              {listing.hindiText}
            </p>
          )}
          <p className="text-[13px] text-[#172B3A] whitespace-pre-line">
            {listing.originalMessage || listing.originalPost || listing.rawAdText || listing.adDescription || listing.adContent || listing.noticeSummary || listing.description}
          </p>
        </div>

        {/* Source-Specific Metadata */}
        <div className="border border-[#DCE3E8] p-3.5 text-[12px] space-y-1.5 bg-[#F8FAFC]">
          <div className="font-semibold uppercase tracking-wide text-[#64748B] mb-1">Source Metadata</div>
          {listing.advertiserName && <div><span className="text-[#64748B]">Advertiser:</span> {listing.advertiserName}</div>}
          {listing.matchedKeywords && (
            <div><span className="text-[#64748B]">Matched Keywords:</span> {listing.matchedKeywords.join(', ')}</div>
          )}
          {listing.portalName && <div><span className="text-[#64748B]">Portal:</span> {listing.portalName}</div>}
          {listing.newspaperName && <div><span className="text-[#64748B]">Newspaper:</span> {listing.newspaperName} ({listing.edition}, {listing.pageNumber})</div>}
          {listing.groupName && <div><span className="text-[#64748B]">Group:</span> {listing.groupName}</div>}
          {listing.authorityName && <div><span className="text-[#64748B]">Authority:</span> {listing.authorityName} ({listing.schemeType})</div>}
          {(listing.originalAdUrl || listing.originalListingUrl || listing.postUrl || listing.messageUrl) && (
            <div className="pt-1 flex items-center gap-1 text-[#087F75]">
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="truncate">
                Demo Reference URL: {listing.originalAdUrl || listing.originalListingUrl || listing.postUrl || listing.messageUrl}
              </span>
            </div>
          )}
        </div>
      </div>
    </Drawer>
  );
}
