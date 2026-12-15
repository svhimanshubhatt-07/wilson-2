import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Layers,
  Clock,
  Sparkles,
  Bookmark,
  Building2,
  Contact,
  ClipboardCheck,
  GitMerge,
  ArrowRight,
  Eye,
} from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { SOURCES, SOURCE_MAP } from '../../data';
import { TODAY_IST, formatINR, formatLocation } from '../../utils/formatters';
import StatCard from '../../components/common/StatCard';
import StatusLabel from '../../components/common/StatusLabel';
import PlatformDistribution from '../../components/charts/PlatformDistribution';
import CollectionChart from '../../components/charts/CollectionChart';
import SaveButton from '../../components/listings/SaveButton';
import ListingDetails from '../../components/listings/ListingDetails';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { listings, stats, sourceHealth, toggleSaveListing, markListingViewed } = usePropertyAI();
  const [selectedListing, setSelectedListing] = useState(null);

  const sourceOverviewRows = useMemo(() => {
    return SOURCES.map((src) => {
      const items = listings.filter((l) => l.sourceId === src.id);
      return {
        ...src,
        total: items.length,
        fetchedToday: items.filter((l) => l.capturedDate === TODAY_IST).length,
        newCount: items.filter((l) => !l.isViewed).length,
      };
    });
  }, [listings]);

  const recentListings = useMemo(() => {
    return [...listings]
      .sort((a, b) => b.capturedDate.localeCompare(a.capturedDate))
      .slice(0, 8);
  }, [listings]);

  const handleViewListing = (item) => {
    markListingViewed(item.id);
    setSelectedListing(item);
  };

  return (
    <div className="space-y-6">
      {/* Demo Notice Strip */}
      <div className="bg-white border border-[#DCE3E8] border-l-4 border-l-[#087F75] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]">
        <div>
          <strong className="text-[#142B38]">Gautam Buddh Nagar Property Intelligence</strong>
          <span className="text-[#64748B] ml-2">
            All metrics, charts, and collection statuses below are calculated from local demonstration datasets.
          </span>
        </div>
        <span className="px-2 py-0.5 text-[11px] font-semibold bg-[#F4F6F8] border border-[#DCE3E8] text-[#172B3A] self-start sm:self-auto">
          Demonstration Mode
        </span>
      </div>

      {/* Section A: Main Statistics */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            label="Total Listings"
            value={stats.totalListings}
            icon={Layers}
            accentColor="#142B38"
            subtitle="Across 10 configured sources"
            onClick={() => navigate('/listings')}
          />
          <StatCard
            label="Fetched Today"
            value={stats.fetchedToday}
            icon={Clock}
            accentColor="#087F75"
            subtitle={`Date: ${TODAY_IST} (IST)`}
            onClick={() => navigate('/listings')}
          />
          <StatCard
            label="New / Unviewed"
            value={stats.newUnviewed}
            icon={Sparkles}
            accentColor="#B45309"
            subtitle="Awaiting operator view"
            onClick={() => navigate('/listings')}
          />
          <StatCard
            label="Saved Properties"
            value={stats.savedTotal}
            icon={Bookmark}
            accentColor="#15803D"
            subtitle={`${stats.savedPropertiesCount} properties · ${stats.savedListingsCount} listings`}
            onClick={() => navigate('/saved-properties')}
          />
        </div>
      </section>

      {/* Section B: Source Overview */}
      <section className="bg-white border border-[#DCE3E8]">
        <div className="px-4 py-3 border-b border-[#DCE3E8] flex items-center justify-between">
          <div>
            <h2 className="text-[17px] font-semibold text-[#172B3A]">Source Overview</h2>
            <p className="text-[12px] text-[#64748B]">
              Demonstration counts calculated directly from each source dataset
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/sources-groups')}
            className="text-[13px] font-medium text-[#087F75] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Manage Sources <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
                <th className="py-2.5 px-4">Source Name</th>
                <th className="py-2.5 px-3 text-right">Total Listings</th>
                <th className="py-2.5 px-3 text-right">Fetched Today</th>
                <th className="py-2.5 px-3 text-right">New</th>
                <th className="py-2.5 px-3">Collection Method</th>
                <th className="py-2.5 px-3">Last Collection</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
              {sourceOverviewRows.map((row) => (
                <tr key={row.id} className="hover:bg-[#F8FAFC]">
                  <td className="py-2.5 px-4 font-medium text-[#172B3A]">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2.5 h-2.5 inline-block shrink-0"
                        style={{ backgroundColor: row.color }}
                      />
                      <span>{row.name}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-right font-semibold text-[#142B38]">{row.total}</td>
                  <td className="py-2.5 px-3 text-right text-[#087F75] font-medium">{row.fetchedToday}</td>
                  <td className="py-2.5 px-3 text-right text-[#B45309] font-medium">{row.newCount}</td>
                  <td className="py-2.5 px-3 text-[#64748B]">{row.collectionMethod}</td>
                  <td className="py-2.5 px-3 text-[#64748B] whitespace-nowrap">{row.lastCollectionTime}</td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => navigate(row.route)}
                      className="px-2.5 py-1 border border-[#DCE3E8] bg-white text-[12px] font-medium text-[#172B3A] hover:border-[#087F75] hover:text-[#087F75] cursor-pointer"
                    >
                      View Listings
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section C: Advertisement Collection Analytics */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5">
          <PlatformDistribution listings={listings} />
        </div>
        <div className="lg:col-span-7">
          <CollectionChart listings={listings} />
        </div>
      </section>

      {/* Section D: Property Management Overview */}
      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="text-[17px] font-semibold text-[#172B3A]">Property Management Overview</h2>
          <span className="text-[12px] text-[#64748B]">
            Merged canonical properties are tracked separately from raw source listings
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            label="Unique Properties"
            value={stats.uniqueProperties}
            icon={Building2}
            accentColor="#142B38"
            subtitle="Canonical merged records"
            onClick={() => navigate('/properties')}
          />
          <StatCard
            label="Total Contacts"
            value={stats.totalContacts}
            icon={Contact}
            accentColor="#087F75"
            subtitle="Owners, brokers, builders"
            onClick={() => navigate('/contacts')}
          />
          <StatCard
            label="Awaiting Review"
            value={stats.pendingReviews}
            icon={ClipboardCheck}
            accentColor="#B45309"
            subtitle="Missing or low-confidence fields"
            onClick={() => navigate('/review-listings')}
          />
          <StatCard
            label="Possible Duplicates"
            value={stats.possibleDuplicates}
            icon={GitMerge}
            accentColor="#B91C1C"
            subtitle="Pairs ready for merge check"
            onClick={() => navigate('/duplicate-properties')}
          />
        </div>
      </section>

      {/* Section E: Recent Listings */}
      <section className="bg-white border border-[#DCE3E8]">
        <div className="px-4 py-3 border-b border-[#DCE3E8] flex items-center justify-between">
          <div>
            <h2 className="text-[17px] font-semibold text-[#172B3A]">Recent Listings</h2>
            <p className="text-[12px] text-[#64748B]">Latest property advertisements captured across sources</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/listings')}
            className="px-3 py-1.5 bg-[#142B38] text-white text-[12px] font-medium hover:bg-[#087F75] inline-flex items-center gap-1.5 cursor-pointer"
          >
            View All Listings <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
                <th className="py-2.5 px-4">Property</th>
                <th className="py-2.5 px-3">Location</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Price</th>
                <th className="py-2.5 px-3">Source</th>
                <th className="py-2.5 px-3">Captured Date</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
              {recentListings.map((item) => (
                <tr key={item.id} className="hover:bg-[#F8FAFC]">
                  <td className="py-2.5 px-4 font-medium text-[#172B3A] max-w-[230px] truncate">
                    {item.title}
                  </td>
                  <td className="py-2.5 px-3 text-[#64748B] whitespace-nowrap">
                    {formatLocation(item.sectorOrVillage, item.zone)}
                  </td>
                  <td className="py-2.5 px-3 text-[#172B3A] whitespace-nowrap">{item.propertyType}</td>
                  <td className="py-2.5 px-3 font-semibold text-[#142B38] whitespace-nowrap">
                    {formatINR(item.price, item.transactionType)}
                  </td>
                  <td className="py-2.5 px-3 text-[#087F75] font-medium whitespace-nowrap">
                    {SOURCE_MAP[item.sourceId]?.shortName || item.sourceId}
                  </td>
                  <td className="py-2.5 px-3 text-[#64748B] whitespace-nowrap">{item.capturedDate}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <StatusLabel status={item.reviewStatus} />
                  </td>
                  <td className="py-2.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <SaveButton isSaved={item.isSaved} onToggle={() => toggleSaveListing(item.id)} compact />
                      <button
                        type="button"
                        onClick={() => handleViewListing(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#142B38] text-white text-[12px] hover:bg-[#087F75] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Details
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section F: Source Health Summary */}
      <section className="bg-white border border-[#DCE3E8]">
        <div className="px-4 py-3 border-b border-[#DCE3E8] flex items-center justify-between">
          <div>
            <h2 className="text-[17px] font-semibold text-[#172B3A]">Source Health Summary (Simulated)</h2>
            <p className="text-[12px] text-[#64748B]">
              Simulated schedule and job status for all configured property sources
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/source-health')}
            className="text-[13px] font-medium text-[#087F75] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Full Health Monitor <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
                <th className="py-2.5 px-4">Source Name</th>
                <th className="py-2.5 px-3">Collection Method</th>
                <th className="py-2.5 px-3">Last Successful</th>
                <th className="py-2.5 px-3">Next Scheduled</th>
                <th className="py-2.5 px-3 text-right">Failed Jobs</th>
                <th className="py-2.5 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
              {sourceHealth.map((sh) => (
                <tr key={sh.id} className="hover:bg-[#F8FAFC]">
                  <td className="py-2.5 px-4 font-medium text-[#172B3A]">{sh.sourceName}</td>
                  <td className="py-2.5 px-3 text-[#64748B]">{sh.collectionMethod}</td>
                  <td className="py-2.5 px-3 text-[#64748B] whitespace-nowrap">{sh.lastSuccessful}</td>
                  <td className="py-2.5 px-3 text-[#64748B] whitespace-nowrap">{sh.nextScheduled}</td>
                  <td className="py-2.5 px-3 text-right font-medium text-[#172B3A]">{sh.consecutiveFailures}</td>
                  <td className="py-2.5 px-4">
                    <StatusLabel status={sh.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ListingDetails
        listing={selectedListing ? listings.find((l) => l.id === selectedListing.id) || selectedListing : null}
        isOpen={Boolean(selectedListing)}
        onClose={() => setSelectedListing(null)}
        onToggleSave={toggleSaveListing}
      />
    </div>
  );
}
