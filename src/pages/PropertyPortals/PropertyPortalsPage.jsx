import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import SourcePageTemplate from '../../components/listings/SourcePageTemplate';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { ZONES, ALL_PROPERTY_TYPES } from '../../data';
import { getPropertyImageByType } from '../../assets/images/propertyImages';
import { TODAY_IST } from '../../utils/formatters';

const PORTALS = ['99acres', 'MagicBricks', 'Housing.com', 'NoBroker'];

export default function PropertyPortalsPage() {
  const { addListing } = usePropertyAI();
  const [portalFilter, setPortalFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    portalName: '99acres',
    title: '',
    project: '',
    zone: 'Noida',
    sectorOrVillage: 'Sector 75',
    propertyType: 'Flat',
    price: '8500000',
    size: '1350',
    contactRole: 'Broker',
    phone: '+91 98114 XX289',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addListing({
      id: `PORTAL-DEMO-${Date.now().toString().slice(-3)}`,
      sourceId: 'property-portals',
      propertyId: 'PROP-02',
      contactId: 'CON-10',
      contactName: 'Deepak Malhotra',
      contactRole: form.contactRole,
      phone: form.phone,
      title: form.title.trim(),
      project: form.project || 'Assisted Portal Capture',
      zone: form.zone,
      sectorOrVillage: form.sectorOrVillage,
      propertyType: form.propertyType,
      transactionType: 'Sale',
      size: Number(form.size) || 1350,
      sizeUnit: 'Sq. Ft.',
      price: Number(form.price) || 8500000,
      capturedDate: TODAY_IST,
      publishedDate: TODAY_IST,
      isViewed: false,
      isSaved: false,
      reviewStatus: 'Pending Review',
      image: getPropertyImageByType(form.propertyType),
      portalName: form.portalName,
      originalListingUrl: `https://portal-preview.example.com/${form.portalName.toLowerCase()}/demo`,
      description: `Assisted capture from ${form.portalName}: ${form.title}`,
    });
    setForm((p) => ({ ...p, title: '', project: '' }));
    setShowForm(false);
  };

  const collectionPanel = (
    <div className="bg-white border border-[#DCE3E8] p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-[15px] font-semibold text-[#172B3A]">Assisted Portal Capture (Demo)</h3>
          <p className="text-[12px] text-[#64748B]">
            Log listings from 99acres, MagicBricks, Housing.com, or NoBroker manually. No portal login or scraping.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#087F75] text-white text-[13px] font-medium cursor-pointer self-start"
        >
          <PlusCircle className="w-4 h-4" />
          {showForm ? 'Close Form' : 'Capture Portal Listing (Demo)'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="pt-3 border-t border-[#DCE3E8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[13px]">
          <select
            value={form.portalName}
            onChange={(e) => setForm((p) => ({ ...p, portalName: e.target.value }))}
            className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
          >
            {PORTALS.map((pt) => <option key={pt} value={pt}>{pt}</option>)}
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
            placeholder="Project Name"
            value={form.project}
            onChange={(e) => setForm((p) => ({ ...p, project: e.target.value }))}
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
            Save Portal Capture
          </button>
        </form>
      )}
    </div>
  );

  const extraFilters = (
    <select
      value={portalFilter}
      onChange={(e) => setPortalFilter(e.target.value)}
      className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
    >
      <option value="All">All Property Portals</option>
      {PORTALS.map((pt) => (
        <option key={pt} value={pt}>{pt}</option>
      ))}
    </select>
  );

  return (
    <SourcePageTemplate
      sourceId="property-portals"
      collectionPanel={collectionPanel}
      extraFilters={extraFilters}
      customFilterFn={(l) => portalFilter === 'All' || l.portalName === portalFilter}
    />
  );
}
