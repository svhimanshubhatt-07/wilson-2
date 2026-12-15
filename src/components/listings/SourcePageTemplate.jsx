import React, { useMemo, useState } from 'react';
import { Layers, Clock, Sparkles, Bookmark, LayoutGrid, Table as TableIcon } from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { SOURCE_MAP, ZONES, ALL_PROPERTY_TYPES } from '../../data';
import { TODAY_IST } from '../../utils/formatters';
import StatCard from '../common/StatCard';
import SearchBar from '../common/SearchBar';
import Pagination from '../common/Pagination';
import EmptyState from '../common/EmptyState';
import ListingTable from './ListingTable';
import ListingCard from './ListingCard';
import ListingDetails from './ListingDetails';

export default function SourcePageTemplate({
  sourceId,
  title,
  description,
  collectionPanel,
  extraFilters,
  customFilterFn,
  renderCustomContent,
  defaultView = 'table',
}) {
  const { listings, toggleSaveListing, markListingViewed } = usePropertyAI();
  const source = SOURCE_MAP[sourceId];

  const [search, setSearch] = useState('');
  const [zone, setZone] = useState('All');
  const [propertyType, setPropertyType] = useState('All');
  const [viewMode, setViewMode] = useState(defaultView);
  const [page, setPage] = useState(1);
  const [selectedListing, setSelectedListing] = useState(null);

  const pageSize = 10;

  const sourceListings = useMemo(
    () => listings.filter((l) => l.sourceId === sourceId),
    [listings, sourceId]
  );

  const stats = useMemo(() => {
    const total = sourceListings.length;
    const today = sourceListings.filter((l) => l.capturedDate === TODAY_IST).length;
    const unviewed = sourceListings.filter((l) => !l.isViewed).length;
    const saved = sourceListings.filter((l) => l.isSaved).length;
    return { total, today, unviewed, saved };
  }, [sourceListings]);

  const filtered = useMemo(() => {
    return sourceListings.filter((l) => {
      if (zone !== 'All' && l.zone !== zone) return false;
      if (propertyType !== 'All' && l.propertyType !== propertyType) return false;
      if (customFilterFn && !customFilterFn(l)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${l.id} ${l.title} ${l.zone} ${l.sectorOrVillage} ${l.project} ${l.contactName} ${l.description} ${l.hindiText || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sourceListings, zone, propertyType, search, customFilterFn]);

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
      {/* 1. Page title and source description */}
      <div className="bg-white border border-[#DCE3E8] p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-[22px] font-semibold text-[#172B3A]">{title || source?.name}</h2>
            <span className="px-2 py-0.5 text-[11px] font-medium bg-[#F4F6F8] border border-[#DCE3E8] text-[#64748B]">
              Demo Data
            </span>
          </div>
          <p className="text-[13px] text-[#64748B] mt-0.5">{description || source?.description}</p>
        </div>
        <div className="text-[12px] text-[#64748B] shrink-0">
          Collection: <strong className="text-[#172B3A]">{source?.collectionMethod}</strong> · Last:{' '}
          <strong className="text-[#172B3A]">{source?.lastCollectionTime}</strong>
        </div>
      </div>

      {/* 2. Source-specific collection action */}
      {collectionPanel && <div>{collectionPanel}</div>}

      {/* 3. Four statistics: Total, Fetched Today, New, Saved */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Listings" value={stats.total} icon={Layers} accentColor="#142B38" />
        <StatCard label="Fetched Today" value={stats.today} icon={Clock} accentColor="#087F75" />
        <StatCard label="New / Unviewed" value={stats.unviewed} icon={Sparkles} accentColor="#B45309" />
        <StatCard label="Saved Properties" value={stats.saved} icon={Bookmark} accentColor="#15803D" />
      </div>

      {/* 4. Search and filters */}
      <div className="bg-white border border-[#DCE3E8] p-4 space-y-3">
        <div className="flex flex-col lg:flex-row gap-3">
          <SearchBar
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder={`Search ${source?.shortName || ''} listings by title, sector, project, or Hindi text...`}
            className="flex-1"
          />
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={zone}
              onChange={(e) => {
                setZone(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
            >
              <option value="All">All Zones (GB Nagar)</option>
              {ZONES.map((z) => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>

            <select
              value={propertyType}
              onChange={(e) => {
                setPropertyType(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
            >
              <option value="All">All Property Types</option>
              {ALL_PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            {extraFilters}

            {!renderCustomContent && (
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
            )}
          </div>
        </div>
      </div>

      {/* 5. Source-specific listing table or cards */}
      {paged.length === 0 ? (
        <EmptyState
          action={
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setZone('All');
                setPropertyType('All');
                setPage(1);
              }}
              className="px-3 py-1.5 bg-[#087F75] text-white text-[13px] font-medium cursor-pointer"
            >
              Clear Filters
            </button>
          }
        />
      ) : renderCustomContent ? (
        renderCustomContent(paged, handleViewListing, toggleSaveListing)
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

      {/* 7. Pagination */}
      <Pagination
        currentPage={page}
        totalItems={filtered.length}
        pageSize={pageSize}
        onPageChange={setPage}
      />

      {/* 6. Listing details drawer */}
      <ListingDetails
        listing={selectedListing ? listings.find((l) => l.id === selectedListing.id) || selectedListing : null}
        isOpen={Boolean(selectedListing)}
        onClose={() => setSelectedListing(null)}
        onToggleSave={toggleSaveListing}
      />
    </div>
  );
}
