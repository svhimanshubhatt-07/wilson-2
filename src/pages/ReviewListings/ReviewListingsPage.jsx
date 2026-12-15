import React, { useEffect, useState } from 'react';
import { Check, X, Save, SkipForward, AlertTriangle } from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { ZONES, ALL_PROPERTY_TYPES, SIZE_UNITS } from '../../data';
import { PROPERTY_IMAGES } from '../../assets/images/propertyImages';
import StatusLabel from '../../components/common/StatusLabel';

export default function ReviewListingsPage() {
  const { extractionReviews, setExtractionReviews, logActivity, showToast } = usePropertyAI();
  const [selectedId, setSelectedId] = useState(extractionReviews[0]?.id || null);

  const activeReview = extractionReviews.find((r) => r.id === selectedId) || extractionReviews[0] || null;
  const [form, setForm] = useState(activeReview?.extracted || {});

  useEffect(() => {
    if (activeReview) {
      setForm({ ...activeReview.extracted });
    }
  }, [activeReview?.id]);

  const moveToNext = (currentId) => {
    const idx = extractionReviews.findIndex((r) => r.id === currentId);
    const next = extractionReviews[idx + 1] || extractionReviews[0];
    if (next) setSelectedId(next.id);
  };

  const handleAction = (newStatus, actionLabel) => {
    if (!activeReview) return;
    setExtractionReviews((prev) =>
      prev.map((r) =>
        r.id === activeReview.id
          ? { ...r, extracted: { ...form }, status: newStatus }
          : r
      )
    );
    logActivity('Listing review', `${activeReview.listingId} (${actionLabel})`, newStatus);
    showToast(`${actionLabel} for ${activeReview.listingId}`);
    if (newStatus !== 'Corrections Saved') {
      moveToNext(activeReview.id);
    }
  };

  return (
    <div className="space-y-5">
      {/* Queue Strip */}
      <div className="bg-white border border-[#DCE3E8] p-3 flex items-center gap-2 overflow-x-auto">
        <span className="text-[12px] font-semibold uppercase text-[#64748B] shrink-0 mr-2">
          Review Queue ({extractionReviews.filter((r) => r.status === 'Pending').length} Pending):
        </span>
        {extractionReviews.map((rev) => (
          <button
            key={rev.id}
            type="button"
            onClick={() => setSelectedId(rev.id)}
            className={`px-3 py-1.5 text-[12px] border shrink-0 cursor-pointer flex items-center gap-2 ${
              activeReview?.id === rev.id
                ? 'bg-[#142B38] text-white border-[#142B38]'
                : 'bg-[#F8FAFC] text-[#172B3A] border-[#DCE3E8] hover:border-[#087F75]'
            }`}
          >
            <span className="font-mono">{rev.id}</span>
            <span>{rev.issueType}</span>
            <StatusLabel status={rev.status} />
          </button>
        ))}
      </div>

      {activeReview && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Side: Original Advertisement, Raw Text, Preview */}
          <div className="lg:col-span-5 bg-white border border-[#DCE3E8] p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-[#DCE3E8] pb-2.5">
              <div>
                <div className="text-[12px] font-semibold uppercase text-[#087F75]">{activeReview.sourceName}</div>
                <h3 className="text-[16px] font-semibold text-[#172B3A]">Original Advertisement ({activeReview.listingId})</h3>
              </div>
              <StatusLabel status={activeReview.status} />
            </div>

            <img
              src={PROPERTY_IMAGES.newspaper}
              alt="Document Preview"
              className="w-full h-44 object-cover border border-[#DCE3E8]"
            />

            <div>
              <div className="text-[12px] font-semibold uppercase text-[#64748B] mb-1.5">
                Raw Captured Text (Preserved)
              </div>
              <div className="p-3.5 bg-[#F8FAFC] border border-[#DCE3E8] text-[13px] text-[#172B3A] whitespace-pre-line">
                {activeReview.rawText}
              </div>
            </div>
          </div>

          {/* Right Side: Editable Extracted Details */}
          <div className="lg:col-span-7 bg-white border border-[#DCE3E8] p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#DCE3E8] pb-2.5">
              <div>
                <h3 className="text-[16px] font-semibold text-[#172B3A]">Extracted Property Details</h3>
                <p className="text-[12px] text-[#64748B]">Verify or correct fields before approving into the main directory</p>
              </div>
              <div className="px-3 py-1 bg-[#FFFBEB] border border-[#FDE68A] text-[12px] font-semibold text-[#B45309]">
                Sample Confidence: {activeReview.confidence}%
              </div>
            </div>

            {activeReview.missingFields.length > 0 && (
              <div className="p-3 bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-[12px] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Missing fields flagged: <strong>{activeReview.missingFields.join(', ')}</strong></span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
              <div className="sm:col-span-2">
                <label className="block text-[11px] uppercase text-[#64748B] mb-1">Property Title</label>
                <input
                  type="text"
                  value={form.title || ''}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  className="w-full px-3 py-2 border border-[#DCE3E8]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase text-[#64748B] mb-1">Zone</label>
                <select
                  value={form.zone || ''}
                  onChange={(e) => setForm((p) => ({ ...p, zone: e.target.value }))}
                  className={`w-full px-3 py-2 border bg-white ${!form.zone ? 'border-[#B91C1C]' : 'border-[#DCE3E8]'}`}
                >
                  <option value="">-- Select Zone --</option>
                  {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase text-[#64748B] mb-1">Sector or Village</label>
                <input
                  type="text"
                  value={form.sectorOrVillage || ''}
                  onChange={(e) => setForm((p) => ({ ...p, sectorOrVillage: e.target.value }))}
                  placeholder="Enter sector or village"
                  className={`w-full px-3 py-2 border ${!form.sectorOrVillage ? 'border-[#B91C1C]' : 'border-[#DCE3E8]'}`}
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase text-[#64748B] mb-1">Property Type</label>
                <select
                  value={form.propertyType || ''}
                  onChange={(e) => setForm((p) => ({ ...p, propertyType: e.target.value }))}
                  className="w-full px-3 py-2 border border-[#DCE3E8] bg-white"
                >
                  {ALL_PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase text-[#64748B] mb-1">Sale / Rent</label>
                <select
                  value={form.transactionType || 'Sale'}
                  onChange={(e) => setForm((p) => ({ ...p, transactionType: e.target.value }))}
                  className="w-full px-3 py-2 border border-[#DCE3E8] bg-white"
                >
                  <option value="Sale">Sale</option>
                  <option value="Rent">Rent</option>
                </select>
              </div>

              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-[11px] uppercase text-[#64748B] mb-1">Size</label>
                  <input
                    type="text"
                    value={form.size || ''}
                    onChange={(e) => setForm((p) => ({ ...p, size: e.target.value }))}
                    className={`w-full px-3 py-2 border ${!form.size ? 'border-[#B91C1C]' : 'border-[#DCE3E8]'}`}
                  />
                </div>
                <div className="w-28">
                  <label className="block text-[11px] uppercase text-[#64748B] mb-1">Unit</label>
                  <select
                    value={form.sizeUnit || 'Sq. Ft.'}
                    onChange={(e) => setForm((p) => ({ ...p, sizeUnit: e.target.value }))}
                    className="w-full px-2 py-2 border border-[#DCE3E8] bg-white"
                  >
                    {SIZE_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase text-[#64748B] mb-1">Price (₹)</label>
                <input
                  type="number"
                  value={form.price || ''}
                  onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                  className="w-full px-3 py-2 border border-[#DCE3E8]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] uppercase text-[#64748B] mb-1">Contact Phone (Masked Demo)</label>
                <input
                  type="text"
                  value={form.phone || ''}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+91 98XXX XX000"
                  className={`w-full px-3 py-2 border ${!form.phone ? 'border-[#B91C1C]' : 'border-[#DCE3E8]'}`}
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[#DCE3E8] flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleAction('Approved', 'Approved')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#15803D] text-white text-[13px] font-medium cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Approve
              </button>
              <button
                type="button"
                onClick={() => handleAction('Corrections Saved', 'Save Corrections')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#087F75] text-white text-[13px] font-medium cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save Corrections
              </button>
              <button
                type="button"
                onClick={() => handleAction('Rejected', 'Rejected')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#B91C1C] text-white text-[13px] font-medium cursor-pointer"
              >
                <X className="w-4 h-4" />
                Reject
              </button>
              <button
                type="button"
                onClick={() => moveToNext(activeReview.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#DCE3E8] bg-white text-[#172B3A] text-[13px] font-medium hover:bg-[#F4F6F8] cursor-pointer ml-auto"
              >
                <SkipForward className="w-4 h-4" />
                Skip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
