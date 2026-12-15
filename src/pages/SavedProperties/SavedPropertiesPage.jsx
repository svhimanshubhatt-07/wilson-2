import React, { useMemo, useState } from 'react';
import { Bookmark, Clock, Building2, Layers } from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { SOURCES, ZONES, ALL_PROPERTY_TYPES } from '../../data';
import { TODAY_IST, formatINR, formatLocation, formatSize } from '../../utils/formatters';
import StatCard from '../../components/common/StatCard';
import EmptyState from '../../components/common/EmptyState';
import ListingTable from '../../components/listings/ListingTable';
import ListingDetails from '../../components/listings/ListingDetails';
import SaveButton from '../../components/listings/SaveButton';

export default function SavedPropertiesPage() {
  const {
    listings,
    properties,
    toggleSaveListing,
    toggleSaveProperty,
    markListingViewed,
  } = usePropertyAI();

  const [tab, setTab] = useState('listings'); // listings | properties
  const [sourceFilter, setSourceFilter] = useState('All');
  const [zoneFilter, setZoneFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [savedDateFilter, setSavedDateFilter] = useState('');
  const [selectedListing, setSelectedListing] = useState(null);

  const savedListings = useMemo(() => listings.filter((l) => l.isSaved), [listings]);
  const savedProperties = useMemo(() => properties.filter((p) => p.isSaved), [properties]);

  const savedTodayCount = useMemo(() => {
    const lToday = savedListings.filter((l) => l.savedDate === TODAY_IST).length;
    const pToday = savedProperties.filter((p) => p.savedDate === TODAY_IST).length;
    return lToday + pToday;
  }, [savedListings, savedProperties]);

  const filteredListings = useMemo(() => {
    return savedListings.filter((l) => {
      if (sourceFilter !== 'All' && l.sourceId !== sourceFilter) return false;
      if (zoneFilter !== 'All' && l.zone !== zoneFilter) return false;
      if (typeFilter !== 'All' && l.propertyType !== typeFilter) return false;
      if (savedDateFilter && l.savedDate !== savedDateFilter) return false;
      return true;
    });
  }, [savedListings, sourceFilter, zoneFilter, typeFilter, savedDateFilter]);

  const filteredProperties = useMemo(() => {
    return savedProperties.filter((p) => {
      if (zoneFilter !== 'All' && p.zone !== zoneFilter) return false;
      if (typeFilter !== 'All' && p.propertyType !== typeFilter) return false;
      if (savedDateFilter && p.savedDate !== savedDateFilter) return false;
      return true;
    });
  }, [savedProperties, zoneFilter, typeFilter, savedDateFilter]);

  const handleViewListing = (item) => {
    markListingViewed(item.id);
    setSelectedListing(item);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Saved"
          value={savedListings.length + savedProperties.length}
          icon={Bookmark}
          accentColor="#142B38"
        />
        <StatCard label="Saved Today" value={savedTodayCount} icon={Clock} accentColor="#087F75" />
        <StatCard label="Saved Properties" value={savedProperties.length} icon={Building2} accentColor="#15803D" />
        <StatCard label="Saved Listings" value={savedListings.length} icon={Layers} accentColor="#B45309" />
      </div>

      {/* Tabs + Filters */}
      <div className="bg-white border border-[#DCE3E8] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex border border-[#DCE3E8] self-start">
          <button
            type="button"
            onClick={() => setTab('listings')}
            className={`px-4 py-2 text-[13px] font-medium cursor-pointer ${
              tab === 'listings' ? 'bg-[#142B38] text-white' : 'bg-white text-[#172B3A]'
            }`}
          >
            Saved Listings ({filteredListings.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('properties')}
            className={`px-4 py-2 text-[13px] font-medium cursor-pointer ${
              tab === 'properties' ? 'bg-[#142B38] text-white' : 'bg-white text-[#172B3A]'
            }`}
          >
            Saved Canonical Properties ({filteredProperties.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[13px]">
          {tab === 'listings' && (
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="All">All Sources</option>
              {SOURCES.map((s) => (
                <option key={s.id} value={s.id}>{s.shortName}</option>
              ))}
            </select>
          )}
          <select
            value={zoneFilter}
            onChange={(e) => setZoneFilter(e.target.value)}
            className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
          >
            <option value="All">All Zones</option>
            {ZONES.map((z) => (
              <option key={z} value={z}>{z}</option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
          >
            <option value="All">All Property Types</option>
            {ALL_PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <input
            type="date"
            value={savedDateFilter}
            onChange={(e) => setSavedDateFilter(e.target.value)}
            className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            title="Filter by Saved Date"
          />
          {(sourceFilter !== 'All' || zoneFilter !== 'All' || typeFilter !== 'All' || savedDateFilter) && (
            <button
              type="button"
              onClick={() => {
                setSourceFilter('All');
                setZoneFilter('All');
                setTypeFilter('All');
                setSavedDateFilter('');
              }}
              className="px-3 py-2 border border-[#DCE3E8] bg-[#F4F6F8] text-[#172B3A] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {tab === 'listings' ? (
        filteredListings.length === 0 ? (
          <EmptyState
            title="No saved listings match your filters"
            description="Click Save on any listing across the dashboard to bookmark it here. Saved items persist in your browser."
          />
        ) : (
          <ListingTable
            listings={filteredListings}
            onView={handleViewListing}
            onToggleSave={toggleSaveListing}
          />
        )
      ) : filteredProperties.length === 0 ? (
        <EmptyState
          title="No saved canonical properties"
          description="Visit the Properties page and click Save Property to bookmark canonical records here."
        />
      ) : (
        <div className="bg-white border border-[#DCE3E8] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
                <th className="py-3 px-3">Property ID</th>
                <th className="py-3 px-3">Property Title</th>
                <th className="py-3 px-3">Location</th>
                <th className="py-3 px-3">Type</th>
                <th className="py-3 px-3">Size</th>
                <th className="py-3 px-3">Price</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
              {filteredProperties.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8FAFC]">
                  <td className="py-3 px-3 font-mono text-[12px] text-[#64748B]">{p.id}</td>
                  <td className="py-3 px-3 font-semibold text-[#172B3A]">{p.title}</td>
                  <td className="py-3 px-3 text-[#64748B]">{formatLocation(p.sectorOrVillage, p.zone)}</td>
                  <td className="py-3 px-3">{p.propertyType}</td>
                  <td className="py-3 px-3">{formatSize(p.size, p.sizeUnit)}</td>
                  <td className="py-3 px-3 font-semibold text-[#142B38]">{formatINR(p.price, p.transactionType)}</td>
                  <td className="py-3 px-3 text-right">
                    <SaveButton isSaved={p.isSaved} onToggle={() => toggleSaveProperty(p.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ListingDetails
        listing={selectedListing ? listings.find((l) => l.id === selectedListing.id) || selectedListing : null}
        isOpen={Boolean(selectedListing)}
        onClose={() => setSelectedListing(null)}
        onToggleSave={toggleSaveListing}
      />
    </div>
  );
}
