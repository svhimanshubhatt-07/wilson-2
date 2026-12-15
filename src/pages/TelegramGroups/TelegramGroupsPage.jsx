import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import SourcePageTemplate from '../../components/listings/SourcePageTemplate';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { GROUPS } from '../../data';
import { buildBaseListing } from '../../data/_seedHelper';
import { TODAY_IST } from '../../utils/formatters';
import StatusLabel from '../../components/common/StatusLabel';

const TG_GROUPS = GROUPS.filter((g) => g.platform === 'Telegram');

export default function TelegramGroupsPage() {
  const { addListing } = usePropertyAI();
  const [groupFilter, setGroupFilter] = useState('All');

  const handleSimulatedCollect = () => {
    const grp = groupFilter === 'All' ? TG_GROUPS[0].name : groupFilter;
    const sample = buildBaseListing('telegram-groups', 2, {
      id: `TELEGRAM-DEMO-${Date.now().toString().slice(-3)}`,
      groupName: grp,
      sender: '@yeida_deals_desk',
      messageId: `MSG-${Math.floor(50000 + Math.random() * 9000)}`,
      originalMessage: `[${grp}] Simulated collection: 300 Sq. M. Plot in YEIDA Sector 18 available. Clear allotment.`,
      mediaType: 'Text Only',
      messageUrl: 'https://t-preview.example.com/c/demo',
      messageDate: `${TODAY_IST} 15:20`,
      capturedDate: TODAY_IST,
      isViewed: false,
    });
    addListing(sample);
  };

  const collectionPanel = (
    <div className="bg-white border border-[#DCE3E8] p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-[15px] font-semibold text-[#172B3A]">Configured Telegram Groups (Simulated)</h3>
          <p className="text-[12px] text-[#64748B]">
            Sample status of configured Telegram channels. No Telegram API connection is active.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSimulatedCollect}
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#142B38] text-white text-[13px] font-medium hover:bg-[#087F75] cursor-pointer self-start"
        >
          <RefreshCw className="w-4 h-4" />
          Simulate Collection Now
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {TG_GROUPS.map((g) => (
          <div key={g.id} className="border border-[#DCE3E8] bg-[#F8FAFC] p-3 text-[12px]">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-semibold text-[#172B3A] truncate">{g.name}</span>
              <StatusLabel status={g.status} />
            </div>
            <div className="text-[#64748B]">Members: {g.members.toLocaleString('en-IN')}</div>
            <div className="text-[#64748B]">Last sync: {g.lastExport}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const extraFilters = (
    <select
      value={groupFilter}
      onChange={(e) => setGroupFilter(e.target.value)}
      className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white text-[#172B3A]"
    >
      <option value="All">All Telegram Groups</option>
      {TG_GROUPS.map((g) => (
        <option key={g.id} value={g.name}>{g.name}</option>
      ))}
    </select>
  );

  return (
    <SourcePageTemplate
      sourceId="telegram-groups"
      collectionPanel={collectionPanel}
      extraFilters={extraFilters}
      customFilterFn={(l) => groupFilter === 'All' || l.groupName === groupFilter}
    />
  );
}
