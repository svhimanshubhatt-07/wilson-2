import React, { useState } from 'react';
import { Eye, FileText } from 'lucide-react';
import SourcePageTemplate from '../../components/listings/SourcePageTemplate';
import StatusLabel from '../../components/common/StatusLabel';
import SaveButton from '../../components/listings/SaveButton';
import { formatINR, formatLocation, formatSize } from '../../utils/formatters';

export default function AuthoritySchemesPage() {
  const [authorityFilter, setAuthorityFilter] = useState('All');
  const [schemeTypeFilter, setSchemeTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const collectionPanel = (
    <div className="bg-[#FFFBEB] border border-[#FDE68A] border-l-4 border-l-[#B45309] px-4 py-3 text-[13px] text-[#172B3A]">
      <strong>Demonstration Records Only:</strong> All Noida Authority, GNIDA, and YEIDA schemes, reserve prices,
      and dates shown below are sample demonstration records for UI evaluation.
    </div>
  );

  const extraFilters = (
    <>
      <select
        value={authorityFilter}
        onChange={(e) => setAuthorityFilter(e.target.value)}
        className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
      >
        <option value="All">All Authorities</option>
        <option value="Noida Authority">Noida Authority</option>
        <option value="GNIDA">GNIDA</option>
        <option value="YEIDA">YEIDA</option>
      </select>

      <select
        value={schemeTypeFilter}
        onChange={(e) => setSchemeTypeFilter(e.target.value)}
        className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
      >
        <option value="All">Allotments &amp; E-auctions</option>
        <option value="Allotment">Allotment</option>
        <option value="E-auction">E-auction</option>
      </select>

      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
      >
        <option value="All">All Scheme Statuses</option>
        <option value="Open for Application">Open for Application</option>
        <option value="Bidding Active">Bidding Active</option>
        <option value="Upcoming">Upcoming</option>
        <option value="Closed">Closed</option>
      </select>
    </>
  );

  return (
    <SourcePageTemplate
      sourceId="authority-schemes"
      collectionPanel={collectionPanel}
      extraFilters={extraFilters}
      customFilterFn={(l) => {
        if (authorityFilter !== 'All' && l.authorityName !== authorityFilter) return false;
        if (schemeTypeFilter !== 'All' && l.schemeType !== schemeTypeFilter) return false;
        if (statusFilter !== 'All' && l.schemeStatus !== statusFilter) return false;
        return true;
      }}
      renderCustomContent={(items, onView, onToggleSave) => (
        <div className="bg-white border border-[#DCE3E8] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[980px]">
            <thead>
              <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
                <th className="py-3 px-3">Authority</th>
                <th className="py-3 px-3">Scheme Name</th>
                <th className="py-3 px-3">Type</th>
                <th className="py-3 px-3">Location</th>
                <th className="py-3 px-3">Plot Size</th>
                <th className="py-3 px-3">Reserve Price</th>
                <th className="py-3 px-3">Closing / Auction</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
              {items.map((s) => (
                <tr key={s.id} className="hover:bg-[#F8FAFC]">
                  <td className="py-3 px-3 font-semibold text-[#142B38] whitespace-nowrap">{s.authorityName}</td>
                  <td className="py-3 px-3 max-w-[240px]">
                    <button
                      type="button"
                      onClick={() => onView(s)}
                      className="font-medium text-[#172B3A] hover:text-[#087F75] text-left cursor-pointer"
                    >
                      {s.schemeName}
                    </button>
                    <div className="text-[11px] text-[#64748B] flex items-center gap-1 mt-0.5">
                      <FileText className="w-3 h-3" /> Demo Notice Preview
                    </div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">{s.schemeType}</td>
                  <td className="py-3 px-3 text-[#64748B] whitespace-nowrap">
                    {formatLocation(s.sectorOrVillage, s.zone)}
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">{formatSize(s.size, s.sizeUnit)}</td>
                  <td className="py-3 px-3 font-semibold text-[#142B38] whitespace-nowrap">
                    {formatINR(s.reservePrice)}
                  </td>
                  <td className="py-3 px-3 text-[12px] text-[#64748B] whitespace-nowrap">
                    <div>Close: {s.applicationClosingDate}</div>
                    <div>Auction/Draw: {s.auctionDate}</div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <StatusLabel status={s.schemeStatus} />
                  </td>
                  <td className="py-3 px-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <SaveButton isSaved={s.isSaved} onToggle={() => onToggleSave(s.id)} compact />
                      <button
                        type="button"
                        onClick={() => onView(s)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#142B38] text-white text-[12px] hover:bg-[#087F75] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Brochure
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    />
  );
}
