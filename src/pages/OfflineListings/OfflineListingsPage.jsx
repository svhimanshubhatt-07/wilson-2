import React, { useState } from 'react';
import { Upload, CheckCircle2 } from 'lucide-react';
import SourcePageTemplate from '../../components/listings/SourcePageTemplate';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { ZONES, ALL_PROPERTY_TYPES, SIZE_UNITS } from '../../data';
import { getPropertyImageByType, PROPERTY_IMAGES } from '../../assets/images/propertyImages';
import { TODAY_IST } from '../../utils/formatters';

export default function OfflineListingsPage() {
  const { addListing } = usePropertyAI();
  const [activeTab, setActiveTab] = useState('direct'); // direct | print

  const [directForm, setDirectForm] = useState({
    title: '',
    propertyType: 'Flat',
    transactionType: 'Sale',
    zone: 'Noida',
    sectorOrVillage: '',
    project: '',
    size: '',
    sizeUnit: 'Sq. Ft.',
    price: '',
    contactName: '',
    contactRole: 'Owner',
    phone: '',
    description: '',
    consent: false,
  });
  const [formError, setFormError] = useState('');

  const [printType, setPrintType] = useState('Pamphlet');
  const [printPreview, setPrintPreview] = useState(null);

  const handleDirectSubmit = (e) => {
    e.preventDefault();
    if (!directForm.title.trim() || !directForm.sectorOrVillage.trim() || !directForm.phone.trim()) {
      setFormError('Please fill in Property Title, Sector/Village, and Phone Number.');
      return;
    }
    if (!directForm.consent) {
      setFormError('Please confirm the consent checkbox before saving.');
      return;
    }
    setFormError('');

    addListing({
      id: `OFFLINE-DIR-${Date.now().toString().slice(-3)}`,
      sourceId: 'offline-listings',
      propertyId: 'PROP-01',
      contactId: 'CON-02',
      contactName: directForm.contactName || 'Direct Field Contact',
      contactRole: directForm.contactRole,
      phone: directForm.phone,
      title: directForm.title.trim(),
      project: directForm.project || 'Independent',
      zone: directForm.zone,
      sectorOrVillage: directForm.sectorOrVillage.trim(),
      propertyType: directForm.propertyType,
      transactionType: directForm.transactionType,
      size: Number(directForm.size) || 1000,
      sizeUnit: directForm.sizeUnit,
      price: Number(directForm.price) || 5000000,
      capturedDate: TODAY_IST,
      publishedDate: TODAY_IST,
      isViewed: false,
      isSaved: false,
      reviewStatus: 'Approved',
      image: getPropertyImageByType(directForm.propertyType),
      entryMethod: 'Direct Entry',
      printMaterialType: 'Field Visit Form',
      consentGiven: true,
      description: directForm.description || 'Entered via Offline Direct Entry form.',
    });

    setDirectForm({
      title: '',
      propertyType: 'Flat',
      transactionType: 'Sale',
      zone: 'Noida',
      sectorOrVillage: '',
      project: '',
      size: '',
      sizeUnit: 'Sq. Ft.',
      price: '',
      contactName: '',
      contactRole: 'Owner',
      phone: '',
      description: '',
      consent: false,
    });
  };

  const handlePrintUpload = (e) => {
    const file = e.target.files?.[0];
    setPrintPreview({
      fileName: file ? file.name : `${printType}_Sample_Scan.jpg`,
      printMaterialType: printType,
      title: `${printType}: Freehold Plots in Bisrakh, Greater Noida West`,
      zone: 'Greater Noida West',
      sectorOrVillage: 'Bisrakh',
      propertyType: 'Plots',
      size: '150',
      sizeUnit: 'Sq. Yd.',
      price: '5400000',
      phone: '+91 98992 XX618',
    });
  };

  const handleSavePrintDemo = (e) => {
    e.preventDefault();
    if (!printPreview) return;
    addListing({
      id: `OFFLINE-PRT-${Date.now().toString().slice(-3)}`,
      sourceId: 'offline-listings',
      propertyId: 'PROP-15',
      contactId: 'CON-06',
      contactName: 'Pradeep Kumar',
      contactRole: 'Broker',
      phone: printPreview.phone,
      title: printPreview.title,
      project: 'Offline Print Capture',
      zone: printPreview.zone,
      sectorOrVillage: printPreview.sectorOrVillage,
      propertyType: printPreview.propertyType,
      transactionType: 'Sale',
      size: Number(printPreview.size) || 150,
      sizeUnit: printPreview.sizeUnit,
      price: Number(printPreview.price) || 5400000,
      capturedDate: TODAY_IST,
      publishedDate: TODAY_IST,
      isViewed: false,
      isSaved: false,
      reviewStatus: 'Pending Review',
      image: PROPERTY_IMAGES.plot,
      entryMethod: 'Print Material',
      printMaterialType: printPreview.printMaterialType,
      consentGiven: true,
      description: `Uploaded ${printPreview.printMaterialType}: ${printPreview.fileName}`,
    });
    setPrintPreview(null);
  };

  const collectionPanel = (
    <div className="bg-white border border-[#DCE3E8]">
      <div className="flex border-b border-[#DCE3E8]">
        <button
          type="button"
          onClick={() => setActiveTab('direct')}
          className={`px-5 py-3 text-[13px] font-semibold cursor-pointer ${
            activeTab === 'direct' ? 'bg-[#142B38] text-white' : 'bg-[#F4F6F8] text-[#172B3A]'
          }`}
        >
          Direct Entry (Field Form)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('print')}
          className={`px-5 py-3 text-[13px] font-semibold cursor-pointer ${
            activeTab === 'print' ? 'bg-[#142B38] text-white' : 'bg-[#F4F6F8] text-[#172B3A]'
          }`}
        >
          Print Material (Pamphlets / Hoardings / Posters / Brochures)
        </button>
      </div>

      {activeTab === 'direct' ? (
        <form onSubmit={handleDirectSubmit} className="p-4 space-y-3 text-[13px]">
          {formError && (
            <div className="p-2.5 bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-[12px]">
              {formError}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Property Title *"
              value={directForm.title}
              onChange={(e) => setDirectForm((p) => ({ ...p, title: e.target.value }))}
              className="px-3 py-2 border border-[#DCE3E8] sm:col-span-2"
            />
            <select
              value={directForm.propertyType}
              onChange={(e) => setDirectForm((p) => ({ ...p, propertyType: e.target.value }))}
              className="px-3 py-2 border border-[#DCE3E8] bg-white"
            >
              {ALL_PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select
              value={directForm.transactionType}
              onChange={(e) => setDirectForm((p) => ({ ...p, transactionType: e.target.value }))}
              className="px-3 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="Sale">Sale</option>
              <option value="Rent">Rent</option>
            </select>

            <select
              value={directForm.zone}
              onChange={(e) => setDirectForm((p) => ({ ...p, zone: e.target.value }))}
              className="px-3 py-2 border border-[#DCE3E8] bg-white"
            >
              {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
            </select>
            <input
              type="text"
              placeholder="Sector or Village *"
              value={directForm.sectorOrVillage}
              onChange={(e) => setDirectForm((p) => ({ ...p, sectorOrVillage: e.target.value }))}
              className="px-3 py-2 border border-[#DCE3E8]"
            />
            <input
              type="text"
              placeholder="Project Name"
              value={directForm.project}
              onChange={(e) => setDirectForm((p) => ({ ...p, project: e.target.value }))}
              className="px-3 py-2 border border-[#DCE3E8]"
            />
            <div className="flex gap-1.5">
              <input
                type="number"
                placeholder="Size"
                value={directForm.size}
                onChange={(e) => setDirectForm((p) => ({ ...p, size: e.target.value }))}
                className="w-1/2 px-2.5 py-2 border border-[#DCE3E8]"
              />
              <select
                value={directForm.sizeUnit}
                onChange={(e) => setDirectForm((p) => ({ ...p, sizeUnit: e.target.value }))}
                className="w-1/2 px-2 py-2 border border-[#DCE3E8] bg-white"
              >
                {SIZE_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>

            <input
              type="number"
              placeholder="Price (₹)"
              value={directForm.price}
              onChange={(e) => setDirectForm((p) => ({ ...p, price: e.target.value }))}
              className="px-3 py-2 border border-[#DCE3E8]"
            />
            <input
              type="text"
              placeholder="Contact Name"
              value={directForm.contactName}
              onChange={(e) => setDirectForm((p) => ({ ...p, contactName: e.target.value }))}
              className="px-3 py-2 border border-[#DCE3E8]"
            />
            <select
              value={directForm.contactRole}
              onChange={(e) => setDirectForm((p) => ({ ...p, contactRole: e.target.value }))}
              className="px-3 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="Owner">Owner</option>
              <option value="Broker">Broker</option>
              <option value="Builder">Builder</option>
            </select>
            <input
              type="text"
              placeholder="Phone Number (e.g. +91 98XXX XX123) *"
              value={directForm.phone}
              onChange={(e) => setDirectForm((p) => ({ ...p, phone: e.target.value }))}
              className="px-3 py-2 border border-[#DCE3E8]"
            />
          </div>

          <textarea
            rows={2}
            placeholder="Property description & notes..."
            value={directForm.description}
            onChange={(e) => setDirectForm((p) => ({ ...p, description: e.target.value }))}
            className="w-full px-3 py-2 border border-[#DCE3E8]"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-[12px] text-[#172B3A] cursor-pointer">
              <input
                type="checkbox"
                checked={directForm.consent}
                onChange={(e) => setDirectForm((p) => ({ ...p, consent: e.target.checked }))}
                className="w-4 h-4"
              />
              <span>I confirm this offline property entry is for local demonstration storage.</span>
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2 bg-[#087F75] text-white font-medium hover:bg-[#142B38] cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Save Offline Listing
            </button>
          </div>
        </form>
      ) : (
        <div className="p-4 space-y-4 text-[13px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <label className="text-[12px] font-semibold uppercase text-[#64748B]">Material Type:</label>
              <select
                value={printType}
                onChange={(e) => setPrintType(e.target.value)}
                className="px-3 py-1.5 border border-[#DCE3E8] bg-white"
              >
                <option value="Pamphlet">Pamphlet</option>
                <option value="Hoarding">Hoarding</option>
                <option value="Poster">Poster</option>
                <option value="Brochure">Brochure</option>
              </select>
            </div>
            <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#142B38] text-white font-medium hover:bg-[#087F75] cursor-pointer self-start">
              <Upload className="w-4 h-4" />
              <span>Upload {printType} Image / PDF (Demo)</span>
              <input type="file" accept="image/*,.pdf" onChange={handlePrintUpload} className="hidden" />
            </label>
          </div>

          {printPreview && (
            <form onSubmit={handleSavePrintDemo} className="border border-[#087F75] bg-[#F0FDFA] p-4 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4">
                <img src={PROPERTY_IMAGES.plot} alt="Print Preview" className="w-full h-36 object-cover border border-[#DCE3E8]" />
                <div className="text-[11px] text-[#64748B] mt-1">File: {printPreview.fileName}</div>
              </div>
              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={printPreview.title}
                  onChange={(e) => setPrintPreview((p) => ({ ...p, title: e.target.value }))}
                  className="px-2.5 py-1.5 border border-[#DCE3E8] bg-white sm:col-span-2"
                />
                <input
                  type="text"
                  value={printPreview.sectorOrVillage}
                  onChange={(e) => setPrintPreview((p) => ({ ...p, sectorOrVillage: e.target.value }))}
                  className="px-2.5 py-1.5 border border-[#DCE3E8] bg-white"
                />
                <input
                  type="number"
                  value={printPreview.price}
                  onChange={(e) => setPrintPreview((p) => ({ ...p, price: e.target.value }))}
                  className="px-2.5 py-1.5 border border-[#DCE3E8] bg-white"
                />
                <input
                  type="text"
                  value={printPreview.phone}
                  onChange={(e) => setPrintPreview((p) => ({ ...p, phone: e.target.value }))}
                  className="px-2.5 py-1.5 border border-[#DCE3E8] bg-white"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#087F75] text-white font-medium cursor-pointer"
                >
                  Save Editable Print Record
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );

  return <SourcePageTemplate sourceId="offline-listings" collectionPanel={collectionPanel} />;
}
