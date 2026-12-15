import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { SOURCES } from '../../data';

export default function CollectionChart({ listings }) {
  const [granularity, setGranularity] = useState('Day'); // Day | Week | Month
  const [selectedSource, setSelectedSource] = useState('All');
  const [daysWindow, setDaysWindow] = useState('14'); // 7 | 14 | 30

  const activeSources = useMemo(() => {
    if (selectedSource === 'All') return SOURCES;
    return SOURCES.filter((s) => s.id === selectedSource);
  }, [selectedSource]);

  const chartData = useMemo(() => {
    const filtered = selectedSource === 'All'
      ? listings
      : listings.filter((l) => l.sourceId === selectedSource);

    // Anchor at 2026-12-15
    const anchor = new Date('2026-12-15T00:00:00+05:30');
    const cutoff = new Date(anchor);
    cutoff.setDate(cutoff.getDate() - Number(daysWindow));

    const buckets = {};

    filtered.forEach((l) => {
      if (!l.capturedDate) return;
      const d = new Date(`${l.capturedDate}T00:00:00+05:30`);
      if (granularity === 'Day' && d < cutoff) return;

      let key = l.capturedDate;
      if (granularity === 'Week') {
        const diffDays = Math.floor((anchor - d) / (1000 * 60 * 60 * 24));
        const weekNum = Math.floor(diffDays / 7);
        key = weekNum === 0 ? 'This Week' : `${weekNum}w ago`;
      } else if (granularity === 'Month') {
        key = l.capturedDate.slice(0, 7); // YYYY-MM
      } else {
        key = l.capturedDate.slice(5); // MM-DD
      }

      if (!buckets[key]) {
        buckets[key] = { label: key, sortKey: l.capturedDate };
        SOURCES.forEach((s) => {
          buckets[key][s.id] = 0;
        });
      }
      buckets[key][l.sourceId] = (buckets[key][l.sourceId] || 0) + 1;
    });

    return Object.values(buckets).sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  }, [listings, granularity, selectedSource, daysWindow]);

  return (
    <div className="bg-white border border-[#DCE3E8] p-4 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-[16px] font-semibold text-[#172B3A]">Collection Over Time</h3>
          <p className="text-[12px] text-[#64748B]">
            Date-wise listing counts by source (hover for breakdown)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex border border-[#DCE3E8]">
            {['Day', 'Week', 'Month'].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGranularity(g)}
                className={`px-2.5 py-1 text-[12px] font-medium cursor-pointer ${
                  granularity === g
                    ? 'bg-[#142B38] text-white'
                    : 'bg-white text-[#172B3A] hover:bg-[#F4F6F8]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {granularity === 'Day' && (
            <select
              value={daysWindow}
              onChange={(e) => setDaysWindow(e.target.value)}
              className="px-2.5 py-1 text-[12px] border border-[#DCE3E8] bg-white text-[#172B3A]"
            >
              <option value="7">Last 7 Days</option>
              <option value="14">Last 14 Days</option>
              <option value="30">Last 30 Days</option>
            </select>
          )}

          <select
            value={selectedSource}
            onChange={(e) => setSelectedSource(e.target.value)}
            className="px-2.5 py-1 text-[12px] border border-[#DCE3E8] bg-white text-[#172B3A]"
          >
            <option value="All">All Sources</option>
            {SOURCES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} />
            <YAxis tick={{ fontSize: 11, fill: '#64748B' }} allowDecimals={false} />
            <Tooltip
              contentStyle={{
                borderRadius: 0,
                border: '1px solid #DCE3E8',
                fontSize: '12px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            {activeSources.map((src) => (
              <Bar
                key={src.id}
                dataKey={src.id}
                name={src.shortName}
                stackId="a"
                fill={src.color}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
