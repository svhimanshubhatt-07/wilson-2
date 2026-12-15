import React, { useEffect, useMemo, useState } from 'react';
import { Layers, Clock, Sparkles, Bookmark, LayoutGrid, Table as TableIcon, Filter } from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { SOURCES, ZONES, LOCATIONS, ALL_PROPERTY_TYPES } from '../../data';
import { TODAY_IST } from '../../utils/formatters';
import StatCard from '../../components/common/StatCard';
import SearchBar from '../../components/common/SearchBar';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';
import ListingTable from '../../components/listings/ListingTable';
import ListingCard from '../../components/listings/ListingCard';
import ListingDetails from '../../components/listings/ListingDetails';

const EMPTY_FILTERS = {
  search: '',
  sourceId: 'All',
  zone: 'All',
  sectorOrVillage: 'All',
  propertyType: 'All',
  transactionType: 'All',
  minPrice: '',
  maxPrice: '',
  minSize: '',
  maxSize: '',
  dateFrom: '',
  dateTo: '',
  reviewStatus: 'All',
  viewedState: 'All',
  savedState: 'All',
};

export default function AllListingsPage() {
  const { listings, stats, globalSearch, toggleSaveListing, markListingViewed } = usePropertyAI();

  const [draft, setDraft] = useState({ ...EMPTY_FILTERS, search: globalSearch });
  const [applied, setApplied] = useState({ ...EMPTY_FILTERS, search: globalSearch });
  const [sortBy, setSortBy] = useState('date_desc');
  const [viewMode, setViewMode] = useState('table');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(true);
  const [selectedListing, setSelectedListing] = useState(null);

  useEffect(() => {
    if (globalSearch !== applied.search) {
      setDraft((prev) => ({ ...prev, search: globalSearch }));
      setApplied((prev) => ({ ...prev, search: globalSearch }));
      setPage(1);
    }
  }, [globalSearch]);

  const availableSectors = useMemo(() => {
    if (draft.zone === 'All') return LOCATIONS.map((l) => l.sectorOrVillage);
    return LOCATIONS.filter((l) => l.zone === draft.zone).map((l) => l.sectorOrVillage);
  }, [draft.zone]);

  const applyFilters = () => {
    setApplied(draft);
    setPage(1);
  };

  const clearFilters = () => {
    setDraft(EMPTY_FILTERS);
    setApplied(EMPTY_FILTERS);
    setPage(1);
  };

  const filtered = useMemo(() => {
    const result = listings.filter((l) => {
      if (applied.sourceId !== 'All' && l.sourceId !== applied.sourceId) return false;
      if (applied.zone !== 'All' && l.zone !== applied.zone) return false;
      if (applied.sectorOrVillage !== 'All' && l.sectorOrVillage !== applied.sectorOrVillage) return false;
      if (applied.propertyType !== 'All' && l.propertyType !== applied.propertyType) return false;
      if (applied.transactionType !== 'All' && l.transactionType !== applied.transactionType) return false;
      if (applied.reviewStatus !== 'All' && l.reviewStatus !== applied.reviewStatus) return false;
      if (applied.viewedState === 'New' && l.isViewed) return false;
      if (applied.viewedState === 'Viewed' && !l.isViewed) return false;
      if (applied.savedState === 'Saved' && !l.isSaved) return false;
      if (applied.savedState === 'Unsaved' && l.isSaved) return false;
      if (applied.minPrice && Number(l.price) < Number(applied.minPrice)) return false;
      if (applied.maxPrice && Number(l.price) > Number(applied.maxPrice)) return false;
      if (applied.minSize && Number(l.size) < Number(applied.minSize)) return false;
      if (applied.maxSize && Number(l.size) > Number(applied.maxSize)) return false;
      if (applied.dateFrom && l.capturedDate < applied.dateFrom) return false;
      if (applied.dateTo && l.capturedDate > applied.dateTo) return false;

      if (applied.search.trim()) {
        const q = applied.search.toLowerCase();
        const hay = `${l.id} ${l.title} ${l.project} ${l.zone} ${l.sectorOrVillage} ${l.description} ${l.hindiText || ''} ${l.contactName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return result.sort((a, b) => {
      if (sortBy === 'date_desc') return b.capturedDate.localeCompare(a.capturedDate);
      if (sortBy === 'date_asc') return a.capturedDate.localeCompare(b.capturedDate);
      if (sortBy === 'price_desc') return (b.price || 0) - (a.price || 0);
      if (sortBy === 'price_asc') return (a.price || 0) - (b.price || 0);
      return 0;
    });
  }, [listings, applied, sortBy]);

  const pageSize = 12;
  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  const handleViewListing = (item) => {
    markListingViewed(item.id);
    setSelectedListing(item);
  };

  return (
    <div className="space-y-5">
      {/* Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Listings" value={stats.totalListings} icon={Layers} accentColor="#142B38" />
        <StatCard label="Fetched Today" value={stats.fetchedToday} icon={Clock} accentColor="#087F75" />
        <StatCard label="New / Unviewed" value={stats.newUnviewed} icon={Sparkles} accentColor="#B45309" />
        <StatCard label="Saved Properties" value={stats.savedTotal} icon={Bookmark} accentColor="#15803D" />
      </div>

      {/* Filters Panel */}
      <div className="bg-white border border-[#DCE3E8] p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <SearchBar
            value={draft.search}
            onChange={(v) => setDraft((p) => ({ ...p, search: v }))}
            placeholder="Search by property, project, keyword, or advertisement text..."
            className="flex-1"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilters((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#DCE3E8] bg-white text-[13px] font-medium text-[#172B3A] hover:bg-[#F4F6F8] cursor-pointer"
            >
              <Filter className="w-4 h-4 text-[#087F75]" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
            >
              <option value="date_desc">Newest First</option>
              <option value="date_asc">Oldest First</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="price_asc">Price: Low to High</option>
            </select>

            <div className="flex border border-[#DCE3E8]">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`p-2 cursor-pointer ${viewMode === 'table' ? 'bg-[#142B38] text-white' : 'bg-white text-[#64748B]'}`}
                title="Table View"
              >
                <TableIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('card')}
                className={`p-2 cursor-pointer ${viewMode === 'card' ? 'bg-[#142B38] text-white' : 'bg-white text-[#64748B]'}`}
                title="Card View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {showFilters && (
          <div className="pt-3 border-t border-[#DCE3E8] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 text-[13px]">
            <select
              value={draft.sourceId}
              onChange={(e) => setDraft((p) => ({ ...p, sourceId: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="All">All Sources</option>
              {SOURCES.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>

            <select
              value={draft.zone}
              onChange={(e) => setDraft((p) => ({ ...p, zone: e.target.value, sectorOrVillage: 'All' }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="All">All Zones</option>
              {ZONES.map((z) => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>

            <select
              value={draft.sectorOrVillage}
              onChange={(e) => setDraft((p) => ({ ...p, sectorOrVillage: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="All">All Sectors / Villages</option>
              {availableSectors.map((sec) => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>

            <select
              value={draft.propertyType}
              onChange={(e) => setDraft((p) => ({ ...p, propertyType: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="All">All Property Types</option>
              {ALL_PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <select
              value={draft.transactionType}
              onChange={(e) => setDraft((p) => ({ ...p, transactionType: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="All">Sale & Rent</option>
              <option value="Sale">Sale</option>
              <option value="Rent">Rent</option>
            </select>

            <input
              type="number"
              placeholder="Min Price (₹)"
              value={draft.minPrice}
              onChange={(e) => setDraft((p) => ({ ...p, minPrice: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            />
            <input
              type="number"
              placeholder="Max Price (₹)"
              value={draft.maxPrice}
              onChange={(e) => setDraft((p) => ({ ...p, maxPrice: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            />
            <input
              type="number"
              placeholder="Min Size"
              value={draft.minSize}
              onChange={(e) => setDraft((p) => ({ ...p, minSize: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            />
            <input
              type="number"
              placeholder="Max Size"
              value={draft.maxSize}
              onChange={(e) => setDraft((p) => ({ ...p, maxSize: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            />

            <select
              value={draft.reviewStatus}
              onChange={(e) => setDraft((p) => ({ ...p, reviewStatus: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="All">All Review Statuses</option>
              <option value="Approved">Approved</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Needs Info">Needs Info</option>
            </select>

            <input
              type="date"
              value={draft.dateFrom}
              onChange={(e) => setDraft((p) => ({ ...p, dateFrom: e.target.value }))}
              title="Captured From Date"
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            />
            <input
              type="date"
              value={draft.dateTo}
              onChange={(e) => setDraft((p) => ({ ...p, dateTo: e.target.value }))}
              title="Captured To Date"
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            />

            <select
              value={draft.viewedState}
              onChange={(e) => setDraft((p) => ({ ...p, viewedState: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="All">New & Viewed</option>
              <option value="New">New / Unviewed Only</option>
              <option value="Viewed">Viewed Only</option>
            </select>

            <select
              value={draft.savedState}
              onChange={(e) => setDraft((p) => ({ ...p, savedState: e.target.value }))}
              className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="All">Saved & Unsaved</option>
              <option value="Saved">Saved Only</option>
              <option value="Unsaved">Unsaved Only</option>
            </select>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={applyFilters}
                className="flex-1 px-3 py-2 bg-[#087F75] text-white font-medium hover:bg-[#142B38] cursor-pointer"
              >
                Apply Filters
              </button>
              <button
                type="button"
                onClick={clearFilters}
                className="px-3 py-2 border border-[#DCE3E8] bg-white text-[#172B3A] hover:bg-[#F4F6F8] cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      {paged.length === 0 ? (
        <EmptyState
          action={
            <button
              type="button"
              onClick={clearFilters}
              className="px-3 py-1.5 bg-[#087F75] text-white text-[13px] font-medium cursor-pointer"
            >
              Clear All Filters
            </button>
          }
        />
      ) : viewMode === 'table' ? (
        <ListingTable listings={paged} onView={handleViewListing} onToggleSave={toggleSaveListing} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {paged.map((item) => (
            <ListingCard
              key={item.id}
              listing={item}
              onView={handleViewListing}
              onToggleSave={toggleSaveListing}
            />
          ))}
        </div>
      )}

      <Pagination
        currentPage={page}
        totalItems={filtered.length}
        pageSize={pageSize}
        onPageChange={setPage}
      />

      <ListingDetails
        listing={selectedListing ? listings.find((l) => l.id === selectedListing.id) || selectedListing : null}
        isOpen={Boolean(selectedListing)}
        onClose={() => setSelectedListing(null)}
        onToggleSave={toggleSaveListing}
      />
    </div>
  );
}
