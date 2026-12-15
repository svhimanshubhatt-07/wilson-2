import React, { useMemo } from 'react';
import { SOURCES } from '../../data';

export default function PlatformDistribution({ listings }) {
  const distribution = useMemo(() => {
    const total = listings.length || 1;
    const counts = {};
    listings.forEach((l) => {
      counts[l.sourceId] = (counts[l.sourceId] || 0) + 1;
    });
    return SOURCES.map((src) => {
      const count = counts[src.id] || 0;
      const pct = Math.round((count / total) * 1000) / 10;
      return {
        id: src.id,
        name: src.name,
        shortName: src.shortName,
        color: src.color,
        count,
        pct,
      };
    }).sort((a, b) => b.count - a.count);
  }, [listings]);

  const maxCount = Math.max(1, ...distribution.map((d) => d.count));

  return (
    <div className="bg-white border border-[#DCE3E8] p-4 h-full flex flex-col">
      <div className="mb-3">
        <h3 className="text-[16px] font-semibold text-[#172B3A]">Source Contribution</h3>
        <p className="text-[12px] text-[#64748B]">
          Total listings and percentage share across {listings.length} records
        </p>
      </div>
      <div className="space-y-2.5 flex-1">
        {distribution.map((item) => (
          <div key={item.id} className="text-[12px]">
            <div className="flex items-center justify-between mb-1">
              <span className="font-medium text-[#172B3A] truncate pr-2">{item.name}</span>
              <span className="text-[#64748B] whitespace-nowrap">
                <strong className="text-[#172B3A]">{item.count}</strong> ({item.pct}%)
              </span>
            </div>
            <div className="w-full h-2.5 bg-[#F4F6F8] border border-[#DCE3E8]">
              <div
                className="h-full transition-all"
                style={{
                  width: `${(item.count / maxCount) * 100}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
