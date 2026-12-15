import React from 'react';
import { Eye } from 'lucide-react';
import { SOURCE_MAP } from '../../data';
import { formatINR, formatLocation, formatSize } from '../../utils/formatters';
import StatusLabel from '../common/StatusLabel';
import SaveButton from './SaveButton';

export default function ListingTable({ listings, onView, onToggleSave, showId = true }) {
  return (
    <div className="bg-white border border-[#DCE3E8] overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[900px]">
        <thead>
          <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
            {showId && <th className="py-3 px-3">Listing ID</th>}
            <th className="py-3 px-3">Property Title</th>
            <th className="py-3 px-3">Location</th>
            <th className="py-3 px-3">Type</th>
            <th className="py-3 px-3">Sale / Rent</th>
            <th className="py-3 px-3">Size</th>
            <th className="py-3 px-3">Price</th>
            <th className="py-3 px-3">Source</th>
            <th className="py-3 px-3">Captured</th>
            <th className="py-3 px-3">Status</th>
            <th className="py-3 px-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
          {listings.map((l) => {
            const source = SOURCE_MAP[l.sourceId];
            return (
              <tr key={l.id} className="hover:bg-[#F8FAFC] transition-colors">
                {showId && (
                  <td className="py-3 px-3 font-mono text-[12px] text-[#64748B] whitespace-nowrap">
                    {l.id}
                  </td>
                )}
                <td className="py-3 px-3 max-w-[240px]">
                  <div className="flex items-center gap-2">
                    {!l.isViewed && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#087F75] text-white shrink-0">
                        NEW
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onView(l)}
                      className="font-semibold text-[#172B3A] hover:text-[#087F75] text-left cursor-pointer line-clamp-1"
                    >
                      {l.title}
                    </button>
                  </div>
                  {l.project && <div className="text-[11px] text-[#64748B]">{l.project}</div>}
                </td>
                <td className="py-3 px-3 text-[#172B3A] whitespace-nowrap">
                  {formatLocation(l.sectorOrVillage, l.zone)}
                </td>
                <td className="py-3 px-3 text-[#172B3A] whitespace-nowrap">{l.propertyType}</td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <StatusLabel status={l.transactionType} />
                </td>
                <td className="py-3 px-3 text-[#172B3A] whitespace-nowrap">
                  {formatSize(l.size, l.sizeUnit)}
                </td>
                <td className="py-3 px-3 font-semibold text-[#142B38] whitespace-nowrap">
                  {formatINR(l.price, l.transactionType)}
                </td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <span className="text-[12px] font-medium text-[#087F75]">
                    {source?.shortName || l.sourceId}
                  </span>
                </td>
                <td className="py-3 px-3 text-[#64748B] whitespace-nowrap">{l.capturedDate}</td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <StatusLabel status={l.reviewStatus} />
                </td>
                <td className="py-3 px-3 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    <SaveButton isSaved={l.isSaved} onToggle={() => onToggleSave(l.id)} compact />
                    <button
                      type="button"
                      onClick={() => onView(l)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#142B38] text-white text-[12px] font-medium hover:bg-[#087F75] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
