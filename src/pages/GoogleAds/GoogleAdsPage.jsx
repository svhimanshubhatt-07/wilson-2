import React, { useState } from 'react';
import { Plus, Trash2, Play, Power, Upload } from 'lucide-react';
import SourcePageTemplate from '../../components/listings/SourcePageTemplate';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { ZONES } from '../../data';
import { buildBaseListing } from '../../data/_seedHelper';
import { TODAY_IST } from '../../utils/formatters';

export default function GoogleAdsPage() {
  const { keywords, setKeywords, addListing, showToast, logActivity } = usePropertyAI();

  const [newKw, setNewKw] = useState('');
  const [newKwZone, setNewKwZone] = useState('Noida');
  const [bulkInput, setBulkInput] = useState('');
  const [showBulk, setShowBulk] = useState(false);

  const [adFormatFilter, setAdFormatFilter] = useState('All');
  const [matchedKwFilter, setMatchedKwFilter] = useState('All');
  const [fetchZone, setFetchZone] = useState('Noida');
  const [fetchDateRange, setFetchDateRange] = useState('Last 7 Days');

  const handleAddKeyword = (e) => {
    e.preventDefault();
    if (!newKw.trim()) return;
    const entry = {
      id: `KW-${Date.now().toString().slice(-4)}`,
      text: newKw.trim(),
      zone: newKwZone,
      enabled: true,
      matches: 0,
    };
    setKeywords((prev) => [entry, ...prev]);
    setNewKw('');
    showToast(`Added keyword "${entry.text}"`);
  };

  const handleBulkAdd = () => {
    const lines = bulkInput
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    if (lines.length === 0) return;
    const entries = lines.map((text, idx) => ({
      id: `KW-${Date.now().toString().slice(-4)}-${idx}`,
      text,
      zone: newKwZone,
      enabled: true,
      matches: 0,
    }));
    setKeywords((prev) => [...entries, ...prev]);
    setBulkInput('');
    setShowBulk(false);
    showToast(`Added ${entries.length} keywords to local list.`);
  };

  const toggleKeyword = (id) => {
    setKeywords((prev) => prev.map((k) => (k.id === id ? { ...k, enabled: !k.enabled } : k)));
  };

  const removeKeyword = (id) => {
    setKeywords((prev) => prev.filter((k) => k.id !== id));
  };

  const handleFetchAdsDemo = () => {
    const enabledKws = keywords.filter((k) => k.enabled);
    const kwText = enabledKws[0]?.text || 'Noida 3 BHK';
    const sample = buildBaseListing('google-ads', Math.floor(Math.random() * 18), {
      id: `GOOGLEADS-DEMO-${Date.now().toString().slice(-3)}`,
      zone: fetchZone,
      capturedDate: TODAY_IST,
      publishedDate: TODAY_IST,
      isViewed: false,
      advertiserName: 'NCR Realty Advisors (Demo Fetch)',
      adTitle: `${kwText} — Verified Listings in ${fetchZone}`,
      adDescription: `Demonstration fetch (${fetchDateRange}): Sample sponsored ad matched for "${kwText}" in ${fetchZone}, Gautam Buddh Nagar.`,
      adFormat: 'Search Text Ad',
      matchedKeywords: [kwText],
      websiteUrl: 'https://example-realty-gbn.in/demo-fetch',
      originalAdUrl: 'https://ads.example.com/preview/demo',
      firstShownDate: TODAY_IST,
      lastShownDate: TODAY_IST,
    });
    addListing(sample);
    logActivity('Listing capture', `Google Ads demo fetch (${fetchZone})`, 'Success');
  };

  const collectionPanel = (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      {/* Keyword Management */}
      <div className="xl:col-span-7 bg-white border border-[#DCE3E8] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[15px] font-semibold text-[#172B3A]">Keyword Management</h3>
            <p className="text-[12px] text-[#64748B]">
              Keywords are stored locally in your browser (persisted in localStorage)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowBulk((s) => !s)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#DCE3E8] text-[12px] font-medium text-[#172B3A] hover:bg-[#F4F6F8] cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            {showBulk ? 'Single Input' : 'Bulk Keyword Input'}
          </button>
        </div>

        {showBulk ? (
          <div className="space-y-2">
            <textarea
              rows={3}
              value={bulkInput}
              onChange={(e) => setBulkInput(e.target.value)}
              placeholder="Enter one keyword per line, e.g.&#10;Sector 150 3 BHK&#10;Jewar Airport Residential Plot"
              className="w-full p-2.5 text-[13px] border border-[#DCE3E8] bg-[#F8FAFC]"
            />
            <button
              type="button"
              onClick={handleBulkAdd}
              className="px-3 py-1.5 bg-[#087F75] text-white text-[12px] font-medium cursor-pointer"
            >
              Add Bulk Keywords
            </button>
          </div>
        ) : (
          <form onSubmit={handleAddKeyword} className="flex flex-wrap gap-2">
            <input
              type="text"
              value={newKw}
              onChange={(e) => setNewKw(e.target.value)}
              placeholder="Add keyword (e.g. YEIDA Sector 20 Plot)"
              className="flex-1 min-w-[200px] px-3 py-1.5 text-[13px] border border-[#DCE3E8]"
            />
            <select
              value={newKwZone}
              onChange={(e) => setNewKwZone(e.target.value)}
              className="px-2.5 py-1.5 text-[13px] border border-[#DCE3E8] bg-white"
            >
              {ZONES.map((z) => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#087F75] text-white text-[13px] font-medium cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Keyword
            </button>
          </form>
        )}

        <div className="max-h-40 overflow-y-auto border border-[#DCE3E8] divide-y divide-[#DCE3E8]">
          {keywords.map((kw) => (
            <div key={kw.id} className="px-3 py-2 flex items-center justify-between text-[12px] bg-white">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`w-2 h-2 shrink-0 ${kw.enabled ? 'bg-[#15803D]' : 'bg-[#94A3B8]'}`} />
                <span className={`font-medium truncate ${kw.enabled ? 'text-[#172B3A]' : 'text-[#64748B] line-through'}`}>
                  {kw.text}
                </span>
                <span className="text-[11px] text-[#64748B]">({kw.zone})</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleKeyword(kw.id)}
                  className="px-2 py-0.5 border border-[#DCE3E8] text-[11px] hover:bg-[#F4F6F8] cursor-pointer inline-flex items-center gap-1"
                >
                  <Power className="w-3 h-3" />
                  {kw.enabled ? 'Disable' : 'Enable'}
                </button>
                <button
                  type="button"
                  onClick={() => removeKeyword(kw.id)}
                  className="p-1 border border-[#DCE3E8] text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer"
                  title="Remove keyword"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fetch Ads Demonstration */}
      <div className="xl:col-span-5 bg-white border border-[#DCE3E8] p-4 flex flex-col justify-between space-y-3">
        <div>
          <h3 className="text-[15px] font-semibold text-[#172B3A]">Fetch Ads (Demonstration)</h3>
          <p className="text-[12px] text-[#64748B] mt-0.5">
            Loads a predefined sample advertisement into the local list. No real Google or SerpApi requests are made.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-[13px]">
          <div>
            <label className="block text-[11px] uppercase text-[#64748B] mb-1">Target Zone</label>
            <select
              value={fetchZone}
              onChange={(e) => setFetchZone(e.target.value)}
              className="w-full px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              {ZONES.map((z) => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] uppercase text-[#64748B] mb-1">Date Range</label>
            <select
              value={fetchDateRange}
              onChange={(e) => setFetchDateRange(e.target.value)}
              className="w-full px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              <option>Today</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={handleFetchAdsDemo}
          className="w-full py-2.5 bg-[#142B38] text-white text-[13px] font-medium hover:bg-[#087F75] inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <Play className="w-4 h-4" />
          Fetch Ads (Load Sample Record)
        </button>
      </div>
    </div>
  );

  const extraFilters = (
    <>
      <select
        value={adFormatFilter}
        onChange={(e) => setAdFormatFilter(e.target.value)}
        className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
      >
        <option value="All">All Ad Formats</option>
        <option value="Search Text Ad">Search Text Ad</option>
        <option value="Responsive Display Ad">Responsive Display Ad</option>
        <option value="Video Preview Ad">Video Preview Ad</option>
      </select>

      <select
        value={matchedKwFilter}
        onChange={(e) => setMatchedKwFilter(e.target.value)}
        className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
      >
        <option value="All">All Matched Keywords</option>
        {keywords.map((k) => (
          <option key={k.id} value={k.text}>{k.text}</option>
        ))}
      </select>
    </>
  );

  return (
    <SourcePageTemplate
      sourceId="google-ads"
      collectionPanel={collectionPanel}
      extraFilters={extraFilters}
      customFilterFn={(l) => {
        if (adFormatFilter !== 'All' && l.adFormat !== adFormatFilter) return false;
        if (matchedKwFilter !== 'All' && !(l.matchedKeywords || []).includes(matchedKwFilter)) return false;
        return true;
      }}
      defaultView="card"
    />
  );
}
