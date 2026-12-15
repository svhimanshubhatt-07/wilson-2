import React, { useState } from 'react';
import { Upload, FileText } from 'lucide-react';
import SourcePageTemplate from '../../components/listings/SourcePageTemplate';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { PROPERTY_IMAGES } from '../../assets/images/propertyImages';
import { TODAY_IST } from '../../utils/formatters';

const NEWSPAPERS = ['Times of India', 'Hindustan Times', 'Dainik Jagran', 'Amar Ujala'];

export default function NewspaperClassifiedsPage() {
  const { addListing } = usePropertyAI();
  const [paperFilter, setPaperFilter] = useState('All');
  const [previewSample, setPreviewSample] = useState(null);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    const name = file ? file.name : 'Dainik_Jagran_Noida_Classified.pdf';
    setPreviewSample({
      fileName: name,
      newspaperName: 'Dainik Jagran',
      edition: 'गौतमबुद्ध नगर संस्करण',
      pageNumber: 'Page 6',
      rawAdText: 'बिक्री हेतु: सेक्टर 75 नोएडा में 2 बीएचके फ्लैट 1120 वर्ग फुट, कीमत 74 लाख। संपर्क: +91 98712 XX409',
      title: '2 BHK Ready to Move Apartment in Sector 75',
      zone: 'Noida',
      sectorOrVillage: 'Sector 75',
      propertyType: 'Apartment',
      price: 7400000,
      size: 1120,
      sizeUnit: 'Sq. Ft.',
      phone: '+91 98712 XX409',
    });
  };

  const handleSaveExtractedDemo = () => {
    if (!previewSample) return;
    addListing({
      id: `NEWS-DEMO-${Date.now().toString().slice(-3)}`,
      sourceId: 'newspaper-classifieds',
      propertyId: 'PROP-02',
      contactId: 'CON-02',
      contactName: 'Amitabh Verma',
      contactRole: 'Owner',
      phone: previewSample.phone,
      title: previewSample.title,
      project: 'Sector 75 Residency',
      zone: previewSample.zone,
      sectorOrVillage: previewSample.sectorOrVillage,
      propertyType: previewSample.propertyType,
      transactionType: 'Sale',
      size: previewSample.size,
      sizeUnit: previewSample.sizeUnit,
      price: previewSample.price,
      capturedDate: TODAY_IST,
      publishedDate: TODAY_IST,
      isViewed: false,
      isSaved: false,
      reviewStatus: 'Pending Review',
      image: PROPERTY_IMAGES.newspaper,
      newspaperName: previewSample.newspaperName,
      edition: previewSample.edition,
      publicationDate: TODAY_IST,
      pageNumber: previewSample.pageNumber,
      rawAdText: previewSample.rawAdText,
      hindiText: previewSample.rawAdText,
      description: previewSample.rawAdText,
    });
    setPreviewSample(null);
  };

  const collectionPanel = (
    <div className="bg-white border border-[#DCE3E8] p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-[15px] font-semibold text-[#172B3A]">Upload Newspaper Scan or E-Paper PDF (Demo)</h3>
          <p className="text-[12px] text-[#64748B]">
            Shows a predefined sample extraction preview. No real OCR or AI model is executed.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#087F75] text-white text-[13px] font-medium cursor-pointer self-start">
          <Upload className="w-4 h-4" />
          <span>Select Image / PDF</span>
          <input type="file" accept="image/*,.pdf" onChange={handleFileSelect} className="hidden" />
        </label>
      </div>

      {previewSample && (
        <div className="border border-[#087F75] bg-[#F0FDFA] p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
          <div>
            <div className="flex items-center gap-1.5 font-semibold text-[#142B38] mb-1">
              <FileText className="w-4 h-4 text-[#087F75]" />
              Sample File: {previewSample.fileName}
            </div>
            <p className="bg-white border border-[#DCE3E8] p-2.5 text-[#172B3A]">{previewSample.rawAdText}</p>
          </div>
          <div className="space-y-1.5">
            <div className="font-semibold text-[#142B38]">Predefined Sample Extracted Details</div>
            <div><strong>Title:</strong> {previewSample.title}</div>
            <div><strong>Location:</strong> {previewSample.sectorOrVillage}, {previewSample.zone}</div>
            <div><strong>Price:</strong> ₹74 Lakh · <strong>Size:</strong> {previewSample.size} {previewSample.sizeUnit}</div>
            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={handleSaveExtractedDemo}
                className="px-3 py-1.5 bg-[#142B38] text-white text-[12px] font-medium cursor-pointer"
              >
                Add Sample to Listings
              </button>
              <button
                type="button"
                onClick={() => setPreviewSample(null)}
                className="px-3 py-1.5 border border-[#DCE3E8] bg-white text-[12px] cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const extraFilters = (
    <select
      value={paperFilter}
      onChange={(e) => setPaperFilter(e.target.value)}
      className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
    >
      <option value="All">All Newspapers</option>
      {NEWSPAPERS.map((n) => (
        <option key={n} value={n}>{n}</option>
      ))}
    </select>
  );

  return (
    <SourcePageTemplate
      sourceId="newspaper-classifieds"
      collectionPanel={collectionPanel}
      extraFilters={extraFilters}
      customFilterFn={(l) => paperFilter === 'All' || l.newspaperName === paperFilter}
      defaultView="card"
    />
  );
}
