import React, { useMemo, useState } from 'react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import SearchBar from '../../components/common/SearchBar';
import StatusLabel from '../../components/common/StatusLabel';

const ACTIVITY_TYPES = [
  'All',
  'Listing capture',
  'Listing review',
  'Property merge',
  'Undo merge',
  'Property correction',
  'Source configuration change',
  'User management',
  'Data export',
];

export default function ActivityLogsPage() {
  const { activityLogs } = usePropertyAI();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const filtered = useMemo(() => {
    return activityLogs.filter((log) => {
      if (typeFilter !== 'All' && log.activity !== typeFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${log.activity} ${log.performedBy} ${log.targetRecord} ${log.status}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activityLogs, typeFilter, search]);

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#DCE3E8] p-4 flex flex-col md:flex-row gap-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search activity logs by user, target record, or action..."
          className="flex-1"
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white"
        >
          {ACTIVITY_TYPES.map((t) => (
            <option key={t} value={t}>{t === 'All' ? 'All Activity Types' : t}</option>
          ))}
        </select>
      </div>

      <div className="bg-white border border-[#DCE3E8] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
              <th className="py-3 px-4">Activity</th>
              <th className="py-3 px-3">Performed By</th>
              <th className="py-3 px-3">Target Record</th>
              <th className="py-3 px-3">Date &amp; Time</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
            {filtered.map((log) => (
              <tr key={log.id} className="hover:bg-[#F8FAFC]">
                <td className="py-3 px-4 font-semibold text-[#172B3A]">{log.activity}</td>
                <td className="py-3 px-3 text-[#172B3A]">{log.performedBy}</td>
                <td className="py-3 px-3 text-[#64748B]">{log.targetRecord}</td>
                <td className="py-3 px-3 text-[#64748B] whitespace-nowrap">{log.timestamp}</td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <StatusLabel status={log.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
