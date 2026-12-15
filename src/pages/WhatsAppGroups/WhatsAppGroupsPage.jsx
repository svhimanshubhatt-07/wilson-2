import React, { useState } from 'react';
import { Upload, MessageSquare, Phone, MapPin, Eye } from 'lucide-react';
import SourcePageTemplate from '../../components/listings/SourcePageTemplate';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { GROUPS } from '../../data';
import { buildBaseListing } from '../../data/_seedHelper';
import { TODAY_IST, formatINR, formatLocation, formatSize } from '../../utils/formatters';
import SaveButton from '../../components/listings/SaveButton';

const WA_GROUPS = GROUPS.filter((g) => g.platform === 'WhatsApp');

export default function WhatsAppGroupsPage() {
  const { addListing } = usePropertyAI();
  const [groupFilter, setGroupFilter] = useState('All');
  const [selectedFile, setSelectedFile] = useState('');
  const [importHistory, setImportHistory] = useState([
    { id: 'IMP-01', file: 'Noida_Ext_Brokers_15Dec.txt', group: 'Noida Extension Brokers Network', parsedCount: 6, date: '2026-12-15 09:00 AM' },
    { id: 'IMP-02', file: 'YEIDA_Jewar_Deals_14Dec.txt', group: 'YEIDA & Jewar Plot Deals', parsedCount: 4, date: '2026-12-14 06:15 PM' },
  ]);

  const handleDemoUpload = (e) => {
    const file = e.target.files?.[0];
    const fileName = file ? file.name : 'WhatsApp_Chat_Export_Demo.txt';
    setSelectedFile(fileName);

    const targetGroup = groupFilter === 'All' ? WA_GROUPS[0].name : groupFilter;
    const sample = buildBaseListing('whatsapp-groups', 0, {
      id: `WHATSAPP-IMP-${Date.now().toString().slice(-3)}`,
      groupName: targetGroup,
      senderName: 'Rajesh Sharma (Broker)',
      capturedDate: TODAY_IST,
      publishedDate: TODAY_IST,
      isViewed: false,
      originalMessage: `*DEMO IMPORT FROM ${fileName}*\n3 BHK Spacious Flat in Gaur City 2\nLocation: Noida Extension Sector 1, Greater Noida West\nSize: 1485 Sq. Ft.\nPrice: ₹82 Lakh\nContact: +91 98110 XX214`,
      messageDate: `${TODAY_IST} 03:20 PM`,
    });
    addListing(sample);
    setImportHistory((prev) => [
      { id: `IMP-${Date.now().toString().slice(-3)}`, file: fileName, group: targetGroup, parsedCount: 1, date: `${TODAY_IST} Now` },
      ...prev,
    ]);
  };

  const collectionPanel = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-6 bg-white border border-[#DCE3E8] p-4 space-y-3">
        <div>
          <h3 className="text-[15px] font-semibold text-[#172B3A]">Upload WhatsApp Chat Export (.txt / .zip)</h3>
          <p className="text-[12px] text-[#64748B]">
            Demonstrates local file selection and sample message import. No WhatsApp account is connected.
          </p>
        </div>
        <label className="flex items-center justify-center gap-2 border border-dashed border-[#087F75] bg-[#F0FDFA] p-4 cursor-pointer text-[13px] font-medium text-[#087F75] hover:bg-[#CCFBF1]/40">
          <Upload className="w-4 h-4" />
          <span>{selectedFile ? `Selected: ${selectedFile} (Click to import another)` : 'Select Chat Export File (Demo Import)'}</span>
          <input type="file" accept=".txt,.zip" onChange={handleDemoUpload} className="hidden" />
        </label>
      </div>

      <div className="lg:col-span-6 bg-white border border-[#DCE3E8] p-4">
        <h3 className="text-[15px] font-semibold text-[#172B3A] mb-2">Recent Import History</h3>
        <div className="divide-y divide-[#DCE3E8] text-[12px] max-h-28 overflow-y-auto">
          {importHistory.map((imp) => (
            <div key={imp.id} className="py-1.5 flex items-center justify-between gap-2">
              <div>
                <div className="font-medium text-[#172B3A]">{imp.file}</div>
                <div className="text-[#64748B]">{imp.group}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-semibold text-[#15803D]">{imp.parsedCount} parsed</div>
                <div className="text-[#64748B]">{imp.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const extraFilters = (
    <select
      value={groupFilter}
      onChange={(e) => setGroupFilter(e.target.value)}
      className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
    >
      <option value="All">All WhatsApp Groups</option>
      {WA_GROUPS.map((g) => (
        <option key={g.id} value={g.name}>{g.name}</option>
      ))}
    </select>
  );

  return (
    <SourcePageTemplate
      sourceId="whatsapp-groups"
      collectionPanel={collectionPanel}
      extraFilters={extraFilters}
      customFilterFn={(l) => groupFilter === 'All' || l.groupName === groupFilter}
      renderCustomContent={(items, onView, onToggleSave) => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((msg) => (
            <div key={msg.id} className="bg-white border border-[#DCE3E8] p-4 flex flex-col justify-between space-y-3">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 border-b border-[#DCE3E8] pb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <MessageSquare className="w-4 h-4 text-[#15803D] shrink-0" />
                    <span className="text-[12px] font-semibold text-[#15803D] truncate">{msg.groupName}</span>
                  </div>
                  <span className="text-[11px] text-[#64748B] whitespace-nowrap">{msg.messageDate}</span>
                </div>

                <div className="text-[12px] text-[#64748B]">
                  Sender: <strong className="text-[#172B3A]">{msg.senderName}</strong>
                </div>

                <div className="bg-[#F8FAFC] border border-[#DCE3E8] p-3 text-[13px] text-[#172B3A] whitespace-pre-line font-normal">
                  {msg.originalMessage}
                </div>

                <div className="grid grid-cols-2 gap-2 text-[12px] pt-1">
                  <div>
                    <span className="text-[#64748B]">Property:</span>{' '}
                    <strong className="text-[#172B3A]">{msg.propertyType} ({formatSize(msg.size, msg.sizeUnit)})</strong>
                  </div>
                  <div>
                    <span className="text-[#64748B]">Price:</span>{' '}
                    <strong className="text-[#142B38]">{formatINR(msg.price, msg.transactionType)}</strong>
                  </div>
                  <div className="flex items-center gap-1 text-[#64748B]">
                    <MapPin className="w-3.5 h-3.5 text-[#087F75]" />
                    <span>{formatLocation(msg.sectorOrVillage, msg.zone)}</span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[#172B3A]">
                    <Phone className="w-3.5 h-3.5 text-[#087F75]" />
                    <span>{msg.phone || 'Not shared'}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#DCE3E8] flex items-center justify-between text-[12px]">
                <span className="text-[#64748B]">Captured: {msg.capturedDate}</span>
                <div className="flex items-center gap-1.5">
                  <SaveButton isSaved={msg.isSaved} onToggle={() => onToggleSave(msg.id)} compact />
                  <button
                    type="button"
                    onClick={() => onView(msg)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#142B38] text-white hover:bg-[#087F75] cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    />
  );
}
