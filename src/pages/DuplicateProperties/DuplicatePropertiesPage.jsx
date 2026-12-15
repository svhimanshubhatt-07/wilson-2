import React from 'react';
import { GitMerge, Split, SkipForward, RotateCcw } from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { formatINR, getNowISTTimestamp } from '../../utils/formatters';
import StatusLabel from '../../components/common/StatusLabel';

export default function DuplicatePropertiesPage() {
  const { duplicateReviews, setDuplicateReviews, mergeLogs, setMergeLogs, logActivity, showToast } = usePropertyAI();

  const handleDecision = (dup, decision) => {
    setDuplicateReviews((prev) =>
      prev.map((d) => (d.id === dup.id ? { ...d, status: decision } : d))
    );

    if (decision === 'Merged') {
      setMergeLogs((prev) => [
        {
          id: `MRG-${Date.now().toString().slice(-4)}`,
          propertyId: dup.id,
          listingIds: [dup.listingA.id, dup.listingB.id],
          action: 'Merged',
          performedBy: 'Vikramaditya Rao',
          timestamp: getNowISTTimestamp(),
        },
        ...prev,
      ]);
      logActivity('Property merge', `Merged ${dup.listingA.id} & ${dup.listingB.id}`, 'Merged');
      showToast(`Merged pair ${dup.id} (raw listings preserved).`);
    } else if (decision === 'Pending') {
      logActivity('Undo merge', `Unlinked ${dup.listingA.id} & ${dup.listingB.id}`, 'Restored');
      showToast(`Merge undone for ${dup.id}.`);
    } else {
      logActivity('Property merge', `Marked ${dup.id} as ${decision}`, decision);
      showToast(`Marked ${dup.id} as ${decision}.`);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#DCE3E8] border-l-4 border-l-[#087F75] p-3.5 text-[13px] text-[#172B3A]">
        <strong>Duplicate Review Demonstration:</strong> Merging pairs links them to a canonical property while
        preserving both original raw listings. No automated AI duplicate detection is running.
      </div>

      <div className="space-y-4">
        {duplicateReviews.map((dup) => (
          <div key={dup.id} className="bg-white border border-[#DCE3E8] p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#DCE3E8] pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[13px] font-semibold text-[#142B38]">{dup.id}</span>
                <span className="px-2.5 py-0.5 bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] text-[12px] font-semibold">
                  Sample Similarity: {dup.similarityScore}%
                </span>
                <StatusLabel status={dup.status} />
              </div>
              <div className="text-[12px] text-[#64748B]">
                Shared Contact: <strong className="text-[#172B3A]">{dup.sharedContact}</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
              {[
                { label: 'Property A', data: dup.listingA },
                { label: 'Property B', data: dup.listingB },
              ].map(({ label, data }) => (
                <div key={data.id} className="border border-[#DCE3E8] bg-[#F8FAFC] p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase text-[#087F75]">{label}</span>
                    <span className="font-mono text-[11px] text-[#64748B]">{data.id}</span>
                  </div>
                  <div className="font-semibold text-[#172B3A] text-[14px]">{data.title}</div>
                  <div><span className="text-[#64748B]">Source:</span> <strong>{data.source}</strong></div>
                  <div><span className="text-[#64748B]">Location:</span> {data.location}</div>
                  <div className="flex items-center justify-between pt-1">
                    <span><span className="text-[#64748B]">Size:</span> <strong>{data.size}</strong></span>
                    <span className="font-bold text-[#142B38]">{formatINR(data.price)}</span>
                  </div>
                  <div className="text-[11px] text-[#64748B]">Captured: {data.capturedDate}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {dup.status !== 'Merged' ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleDecision(dup, 'Merged')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#087F75] text-white text-[13px] font-medium cursor-pointer"
                  >
                    <GitMerge className="w-4 h-4" />
                    Merge
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision(dup, 'Kept Separate')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#142B38] text-white text-[13px] font-medium cursor-pointer"
                  >
                    <Split className="w-4 h-4" />
                    Keep Separate
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision(dup, 'Skipped')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#DCE3E8] bg-white text-[#172B3A] text-[13px] cursor-pointer"
                  >
                    <SkipForward className="w-4 h-4" />
                    Skip
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => handleDecision(dup, 'Pending')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#B91C1C] text-[#B91C1C] bg-white text-[13px] font-medium cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Undo Merge
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Merge History */}
      <div className="bg-white border border-[#DCE3E8] p-4">
        <h3 className="text-[16px] font-semibold text-[#172B3A] mb-3">Recent Merge Logs</h3>
        <div className="divide-y divide-[#DCE3E8] text-[13px]">
          {mergeLogs.map((m) => (
            <div key={m.id} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div>
                <span className="font-mono text-[#64748B] mr-2">{m.id}</span>
                <strong>{m.action}</strong> listings <span className="font-mono">{m.listingIds.join(' + ')}</span>
              </div>
              <div className="text-[12px] text-[#64748B]">
                {m.performedBy} · {m.timestamp}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
