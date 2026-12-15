import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import SourcePageTemplate from '../../components/listings/SourcePageTemplate';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { ZONES, ALL_PROPERTY_TYPES } from '../../data';
import { getPropertyImageByType } from '../../assets/images/propertyImages';
import { TODAY_IST } from '../../utils/formatters';

export default function MetaAdsPage() {
  const { addListing } = usePropertyAI();
  const [platformFilter, setPlatformFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    metaPlatform: 'Facebook',
    pageName: 'Noida Luxury Homes',
    advertiser: 'NCR Realty Advisors',
    adTitle: '',
    zone: 'Noida',
    sectorOrVillage: 'Sector 150',
    propertyType: 'Flat',
    price: '9500000',
    adContent: '',
  });

  const handleAssistedCapture = (e) => {
    e.preventDefault();
    if (!form.adTitle.trim()) return;
    addListing({
      id: `METAADS-DEMO-${Date.now().toString().slice(-3)}`,
      sourceId: 'meta-ads',
      propertyId: 'PROP-02',
      contactId: 'CON-04',
      contactName: form.advertiser,
      contactRole: 'Broker',
      phone: '+91 98185 XX130',
      title: form.adTitle.trim(),
      adTitle: form.adTitle.trim(),
      project: 'Assisted Capture Demo',
      zone: form.zone,
      sectorOrVillage: form.sectorOrVillage,
      propertyType: form.propertyType,
      transactionType: 'Sale',
      size: 1450,
      sizeUnit: 'Sq. Ft.',
      price: Number(form.price) || 9500000,
      capturedDate: TODAY_IST,
      publishedDate: TODAY_IST,
      isViewed: false,
      isSaved: false,
      reviewStatus: 'Pending Review',
      image: getPropertyImageByType(form.propertyType),
      metaPlatform: form.metaPlatform,
      pageName: form.pageName,
      advertiser: form.advertiser,
      adContent: form.adContent || 'Assisted capture demonstration from Meta feed.',
      adUrl: 'https://meta-preview.example.com/ads/demo',
      websiteUrl: 'https://example-meta-landing.in/demo',
      description: form.adContent || 'Assisted capture demonstration from Meta feed.',
    });
    setForm((p) => ({ ...p, adTitle: '', adContent: '' }));
    setShowForm(false);
  };

  const collectionPanel = (
    <div className="bg-white border border-[#DCE3E8] p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-[15px] font-semibold text-[#172B3A]">Assisted Meta Ad Capture (Demo)</h3>
          <p className="text-[12px] text-[#64748B]">
            Record Facebook or Instagram property advertisements manually using local state. No automated scraping.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#087F75] text-white text-[13px] font-medium cursor-pointer self-start"
        >
          <PlusCircle className="w-4 h-4" />
          {showForm ? 'Close Capture Form' : 'Capture Meta Ad (Demo)'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAssistedCapture} className="pt-3 border-t border-[#DCE3E8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[13px]">
          <select
            value={form.metaPlatform}
            onChange={(e) => setForm((p) => ({ ...p, metaPlatform: e.target.value }))}
            className="px-2.5 py-2 border border-[#DCE3E8] bg-white"
          >
            <option value="Facebook">Facebook</option>
            <option value="Instagram">Instagram</option>
          </select>
          <input
            type="text"
            required
            placeholder="Ad Title *"
            value={form.adTitle}
            onChange={(e) => setForm((p) => ({ ...p, adTitle: e.target.value }))}
            className="px-2.5 py-2 border border-[#DCE3E8]"
          />
          <input
            type="text"
            placeholder="Page / Account Name"
            value={form.pageName}
            onChange={(e) => setForm((p) => ({ ...p, pageName: e.target.value }))}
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
            Save Demo Ad
          </button>
        </form>
      )}
    </div>
  );

  const extraFilters = (
    <select
      value={platformFilter}
      onChange={(e) => setPlatformFilter(e.target.value)}
      className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
    >
      <option value="All">Facebook &amp; Instagram</option>
      <option value="Facebook">Facebook Only</option>
      <option value="Instagram">Instagram Only</option>
    </select>
  );

  return (
    <SourcePageTemplate
      sourceId="meta-ads"
      collectionPanel={collectionPanel}
      extraFilters={extraFilters}
      customFilterFn={(l) => platformFilter === 'All' || l.metaPlatform === platformFilter}
      defaultView="card"
    />
  );
}
