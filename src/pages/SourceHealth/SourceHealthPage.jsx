import React, { useMemo } from 'react';
import { Activity, CheckCircle2, PauseCircle, AlertCircle, ClipboardCheck, Pause, Play, RotateCw } from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { TODAY_IST, getNowISTTimestamp } from '../../utils/formatters';
import StatCard from '../../components/common/StatCard';
import StatusLabel from '../../components/common/StatusLabel';

export default function SourceHealthPage() {
  const { sourceHealth, setSourceHealth, listings, stats, logActivity, showToast } = usePropertyAI();

  const summary = useMemo(() => {
    const total = sourceHealth.length;
    const active = sourceHealth.filter((s) => s.status === 'Healthy').length;
    const paused = sourceHealth.filter((s) => s.status === 'Paused').length;
    const failedJobs = sourceHealth.reduce((acc, s) => acc + s.consecutiveFailures, 0);
    return { total, active, paused, failedJobs };
  }, [sourceHealth]);

  const handleTogglePause = (item) => {
    const nextStatus = item.status === 'Paused' ? 'Healthy' : 'Paused';
    setSourceHealth((prev) =>
      prev.map((s) =>
        s.id === item.id
          ? {
              ...s,
              status: nextStatus,
              nextScheduled: nextStatus === 'Paused' ? 'Paused by operator' : 'Scheduled (Simulated)',
            }
          : s
      )
    );
    logActivity('Source configuration change', `${item.sourceName} (${nextStatus})`, nextStatus);
    showToast(`${item.sourceName} set to ${nextStatus} (Demo).`);
  };

  const handleRetry = (item) => {
    const now = getNowISTTimestamp();
    setSourceHealth((prev) =>
      prev.map((s) =>
        s.id === item.id
          ? {
              ...s,
              status: 'Healthy',
              consecutiveFailures: 0,
              lastSuccessful: now,
              lastAttempted: now,
            }
          : s
      )
    );
    logActivity('Source configuration change', `Retried ${item.sourceName}`, 'Healthy');
    showToast(`Simulated retry succeeded for ${item.sourceName}.`);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#DCE3E8] border-l-4 border-l-[#087F75] p-3.5 text-[13px]">
        <strong>Simulated Source Health Monitor:</strong> Collection schedules and job statuses are simulated locally
        with no real background workers running.
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard label="Configured Sources" value={summary.total} icon={Activity} accentColor="#142B38" />
        <StatCard label="Active / Healthy" value={summary.active} icon={CheckCircle2} accentColor="#15803D" />
        <StatCard label="Paused Sources" value={summary.paused} icon={PauseCircle} accentColor="#B45309" />
        <StatCard label="Failed Jobs" value={summary.failedJobs} icon={AlertCircle} accentColor="#B91C1C" />
        <StatCard label="Pending Reviews" value={stats.pendingReviews} icon={ClipboardCheck} accentColor="#087F75" />
      </div>

      <div className="bg-white border border-[#DCE3E8] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1050px]">
          <thead>
            <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
              <th className="py-3 px-3">Source Name</th>
              <th className="py-3 px-3">Collection Method</th>
              <th className="py-3 px-3">Frequency</th>
              <th className="py-3 px-3">Last Successful</th>
              <th className="py-3 px-3">Last Attempted</th>
              <th className="py-3 px-3 text-right">Today</th>
              <th className="py-3 px-3 text-right">Failures</th>
              <th className="py-3 px-3 text-right">Queue</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3 text-right">Actions (Demo)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
            {sourceHealth.map((sh) => {
              const collectedToday = listings.filter(
                (l) => l.sourceId === sh.sourceId && l.capturedDate === TODAY_IST
              ).length;
              return (
                <tr key={sh.id} className="hover:bg-[#F8FAFC]">
                  <td className="py-3 px-3 font-semibold text-[#172B3A]">{sh.sourceName}</td>
                  <td className="py-3 px-3 text-[#64748B]">{sh.collectionMethod}</td>
                  <td className="py-3 px-3 text-[#172B3A] whitespace-nowrap">{sh.frequency}</td>
                  <td className="py-3 px-3 text-[#64748B] whitespace-nowrap">{sh.lastSuccessful}</td>
                  <td className="py-3 px-3 text-[#64748B] whitespace-nowrap">{sh.lastAttempted}</td>
                  <td className="py-3 px-3 text-right font-semibold text-[#087F75]">{collectedToday}</td>
                  <td className="py-3 px-3 text-right font-semibold text-[#172B3A]">{sh.consecutiveFailures}</td>
                  <td className="py-3 px-3 text-right">{sh.queueSize}</td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <StatusLabel status={sh.status} />
                  </td>
                  <td className="py-3 px-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleTogglePause(sh)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#DCE3E8] bg-white text-[12px] hover:bg-[#F4F6F8] cursor-pointer"
                      >
                        {sh.status === 'Paused' ? (
                          <>
                            <Play className="w-3 h-3 text-[#15803D]" /> Resume
                          </>
                        ) : (
                          <>
                            <Pause className="w-3 h-3 text-[#B45309]" /> Pause
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRetry(sh)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#142B38] text-white text-[12px] hover:bg-[#087F75] cursor-pointer"
                      >
                        <RotateCw className="w-3 h-3" /> Retry
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
