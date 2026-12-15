import React, { useState } from 'react';
import { RefreshCw, Star, ExternalLink, MapPin, Phone } from 'lucide-react';
import SourcePageTemplate from '../../components/listings/SourcePageTemplate';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { buildBaseListing } from '../../data/_seedHelper';
import { TODAY_IST } from '../../utils/formatters';
import SaveButton from '../../components/listings/SaveButton';

export default function GoogleBusinessPage() {
  const { addListing } = usePropertyAI();
  const [categoryFilter, setCategoryFilter] = useState('All');

  const handleSimulatedSync = () => {
    const sample = buildBaseListing('google-business', 2, {
      id: `GOOGLEBUSINESS-DEMO-${Date.now().toString().slice(-3)}`,
      businessName: 'Yamuna Expressway Realty Hub (Demo Sync)',
      title: 'Yamuna Expressway Realty Hub (Demo Sync)',
      businessCategory: 'Real Estate Agency',
      address: 'Plot 14, YEIDA Sector 18, Gautam Buddh Nagar, UP',
      website: 'https://example-business-gbn.in/demo',
      rating: 4.6,
      reviewCount: 42,
      mapsUrl: 'https://maps.example.com/?q=YEIDA+Sector+18',
      capturedDate: TODAY_IST,
      isViewed: false,
    });
    addListing(sample);
  };

  const collectionPanel = (
    <div className="bg-white border border-[#DCE3E8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h3 className="text-[15px] font-semibold text-[#172B3A]">Simulated Directory Sync</h3>
        <p className="text-[12px] text-[#64748B]">
          Demonstrates weekly collection of local builders, brokers, and agencies in Gautam Buddh Nagar.
        </p>
      </div>
      <button
        type="button"
        onClick={handleSimulatedSync}
        className="inline-flex items-center gap-2 px-4 py-2 bg-[#142B38] text-white text-[13px] font-medium hover:bg-[#087F75] cursor-pointer shrink-0"
      >
        <RefreshCw className="w-4 h-4" />
        Run Simulated Directory Sync
      </button>
    </div>
  );

  const extraFilters = (
    <select
      value={categoryFilter}
      onChange={(e) => setCategoryFilter(e.target.value)}
      className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
    >
      <option value="All">All Business Categories</option>
      <option value="Real Estate Agency">Real Estate Agency</option>
      <option value="Builder">Builder</option>
      <option value="Property Broker">Property Broker</option>
      <option value="Land & Plot Consultant">Land &amp; Plot Consultant</option>
    </select>
  );

  return (
    <SourcePageTemplate
      sourceId="google-business"
      collectionPanel={collectionPanel}
      extraFilters={extraFilters}
      customFilterFn={(l) => categoryFilter === 'All' || l.businessCategory === categoryFilter}
      renderCustomContent={(items, onView, onToggleSave) => (
        <div className="bg-white border border-[#DCE3E8] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[920px]">
            <thead>
              <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
                <th className="py-3 px-3">Business Name</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Address &amp; Zone</th>
                <th className="py-3 px-3">Contact</th>
                <th className="py-3 px-3">Rating</th>
                <th className="py-3 px-3">Website / Maps</th>
                <th className="py-3 px-3">Last Captured</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
              {items.map((b) => (
                <tr key={b.id} className="hover:bg-[#F8FAFC]">
                  <td className="py-3 px-3 font-semibold text-[#172B3A]">
                    <button
                      type="button"
                      onClick={() => onView(b)}
                      className="text-left hover:text-[#087F75] cursor-pointer"
                    >
                      {b.businessName}
                    </button>
                  </td>
                  <td className="py-3 px-3 text-[#087F75] font-medium whitespace-nowrap">{b.businessCategory}</td>
                  <td className="py-3 px-3 text-[#64748B] max-w-[260px]">
                    <div className="flex items-start gap-1">
                      <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#087F75]" />
                      <span>{b.address}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap font-mono text-[12px]">
                    <div className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-[#64748B]" />
                      {b.phone || 'Not listed'}
                    </div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    {b.rating ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#172B3A]">
                        <Star className="w-3.5 h-3.5 text-[#B45309]" fill="#B45309" />
                        {b.rating} ({b.reviewCount})
                      </span>
                    ) : (
                      <span className="text-[#64748B] text-[12px]">No rating</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-[12px] whitespace-nowrap">
                    <div className="flex flex-col gap-0.5 text-[#087F75]">
                      {b.website ? (
                        <span className="inline-flex items-center gap-1">
                          <ExternalLink className="w-3 h-3" /> Website (Demo)
                        </span>
                      ) : (
                        <span className="text-[#64748B]">No website</span>
                      )}
                      {b.mapsUrl && (
                        <span className="inline-flex items-center gap-1 text-[#142B38]">
                          <MapPin className="w-3 h-3" /> Maps Link (Demo)
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-[#64748B] whitespace-nowrap">{b.capturedDate}</td>
                  <td className="py-3 px-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <SaveButton isSaved={b.isSaved} onToggle={() => onToggleSave(b.id)} compact />
                      <button
                        type="button"
                        onClick={() => onView(b)}
                        className="px-2.5 py-1 bg-[#142B38] text-white text-[12px] hover:bg-[#087F75] cursor-pointer"
                      >
                        Details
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
