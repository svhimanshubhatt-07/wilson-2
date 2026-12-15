import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import SourcePageTemplate from '../../components/listings/SourcePageTemplate';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { GROUPS, ZONES, ALL_PROPERTY_TYPES } from '../../data';
import { getPropertyImageByType } from '../../assets/images/propertyImages';
import { TODAY_IST } from '../../utils/formatters';

const FB_GROUPS = GROUPS.filter((g) => g.platform === 'Facebook');

export default function FacebookListingsPage() {
  const { addListing } = usePropertyAI();
  const [groupFilter, setGroupFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    groupName: FB_GROUPS[0]?.name || '',
    postedBy: '',
    title: '',
    zone: 'Greater Noida West',
    sectorOrVillage: 'Noida Extension Sector 1',
    propertyType: 'Flat',
    price: '7800000',
    phone: '+91 98110 XX000',
    originalPost: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addListing({
      id: `FBLISTINGS-DEMO-${Date.now().toString().slice(-3)}`,
      sourceId: 'facebook-listings',
      propertyId: 'PROP-01',
      contactId: 'CON-01',
      contactName: form.postedBy || 'Facebook User',
      contactRole: 'Broker',
      phone: form.phone,
      title: form.title.trim(),
      project: 'Gaur City 2',
      zone: form.zone,
      sectorOrVillage: form.sectorOrVillage,
      propertyType: form.propertyType,
      transactionType: 'Sale',
      size: 1350,
      sizeUnit: 'Sq. Ft.',
      price: Number(form.price) || 7800000,
      capturedDate: TODAY_IST,
      publishedDate: TODAY_IST,
      isViewed: false,
      isSaved: false,
      reviewStatus: 'Pending Review',
      image: getPropertyImageByType(form.propertyType),
      groupName: form.groupName,
      marketplaceOrGroup: form.groupName.includes('Marketplace') ? 'Marketplace' : 'Facebook Group',
      postedBy: form.postedBy || 'Facebook User',
      originalPost: form.originalPost || form.title,
      postUrl: 'https://fb-preview.example.com/groups/demo',
      description: form.originalPost || form.title,
    });
    setForm((p) => ({ ...p, title: '', postedBy: '', originalPost: '' }));
    setShowForm(false);
  };

  const collectionPanel = (
    <div className="bg-white border border-[#DCE3E8] p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-[15px] font-semibold text-[#172B3A]">Manual Assisted Capture (Facebook)</h3>
          <p className="text-[12px] text-[#64748B]">
            Log property posts from local Gautam Buddh Nagar Facebook groups or Marketplace.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#087F75] text-white text-[13px] font-medium cursor-pointer self-start"
        >
          <PlusCircle className="w-4 h-4" />
          {showForm ? 'Close Form' : 'Add Facebook Post (Demo)'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="pt-3 border-t border-[#DCE3E8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[13px]">
          <select
            value={form.groupName}
            onChange={(e) => setForm((p) => ({ ...p, groupName: e.target.value }))}
            className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
          >
            {FB_GROUPS.map((g) => <option key={g.id} value={g.name}>{g.name}</option>)}
          </select>
          <input
            type="text"
            required
            placeholder="Property Title *"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            className="px-2.5 py-2 border border-[#DCE3E8]"
          />
          <input
            type="text"
            placeholder="Posted By"
            value={form.postedBy}
            onChange={(e) => setForm((p) => ({ ...p, postedBy: e.target.value }))}
            className="px-2.5 py-2 border border-[#DCE3E8]"
          />
          <select
            value={form.zone}
            onChange={(e) => setForm((p) => ({ ...p, zone: e.target.value }))}
            className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
          >
            {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
          <input
            type="text"
            placeholder="Sector / Village"
            value={form.sectorOrVillage}
            onChange={(e) => setForm((p) => ({ ...p, sectorOrVillage: e.target.value }))}
            className="px-2.5 py-2 border border-[#DCE3E8]"
          />
          <select
            value={form.propertyType}
            onChange={(e) => setForm((p) => ({ ...p, propertyType: e.target.value }))}
            className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
          >
            {ALL_PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <input
            type="number"
            placeholder="Price (₹)"
            value={form.price}
            onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
            className="px-2.5 py-2 border border-[#DCE3E8]"
          />
          <button
            type="submit"
            className="px-3 py-2 bg-[#142B38] text-white font-medium hover:bg-[#087F75] cursor-pointer"
          >
            Save Demo Post
          </button>
        </form>
      )}
    </div>
  );

  const extraFilters = (
    <select
      value={groupFilter}
      onChange={(e) => setGroupFilter(e.target.value)}
      className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
    >
      <option value="All">All Groups &amp; Marketplace</option>
      {FB_GROUPS.map((g) => (
        <option key={g.id} value={g.name}>{g.name}</option>
      ))}
    </select>
  );

  return (
    <SourcePageTemplate
      sourceId="facebook-listings"
      collectionPanel={collectionPanel}
      extraFilters={extraFilters}
      customFilterFn={(l) => groupFilter === 'All' || l.groupName === groupFilter}
    />
  );
}
