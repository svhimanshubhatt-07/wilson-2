import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Power } from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { TODAY_IST } from '../../utils/formatters';
import StatusLabel from '../../components/common/StatusLabel';
import Modal from '../../components/common/Modal';

export default function SourcesGroupsPage() {
  const { sourceConfig, setSourceConfig, logActivity, showToast } = usePropertyAI();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    sourceName: '',
    platform: 'WhatsApp',
    groupName: '',
    collectionMethod: 'Chat export upload',
    frequency: 'Daily',
    accountLabel: '',
  });

  const openAdd = () => {
    setEditingId(null);
    setForm({
      sourceName: '',
      platform: 'WhatsApp',
      groupName: '',
      collectionMethod: 'Chat export upload',
      frequency: 'Daily',
      accountLabel: 'Broker Desk Phone 1',
    });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      sourceName: item.sourceName,
      platform: item.platform,
      groupName: item.groupName,
      collectionMethod: item.collectionMethod,
      frequency: item.frequency,
      accountLabel: item.accountLabel,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.sourceName.trim()) return;
    if (editingId) {
      setSourceConfig((prev) =>
        prev.map((s) => (s.id === editingId ? { ...s, ...form } : s))
      );
      logActivity('Source configuration change', `Updated ${form.sourceName}`, 'Saved');
      showToast(`Updated ${form.sourceName}`);
    } else {
      const newEntry = {
        id: `SC-${Date.now().toString().slice(-3)}`,
        ...form,
        active: true,
        lastCollection: `${TODAY_IST} Now`,
      };
      setSourceConfig((prev) => [newEntry, ...prev]);
      logActivity('Source configuration change', `Added ${form.sourceName}`, 'Active');
      showToast(`Added source configuration: ${form.sourceName}`);
    }
    setModalOpen(false);
  };

  const toggleActive = (item) => {
    setSourceConfig((prev) =>
      prev.map((s) => (s.id === item.id ? { ...s, active: !s.active } : s))
    );
    logActivity('Source configuration change', `${item.sourceName} (${!item.active ? 'Enabled' : 'Disabled'})`, !item.active ? 'Active' : 'Inactive');
  };

  const removeConfig = (item) => {
    setSourceConfig((prev) => prev.filter((s) => s.id !== item.id));
    logActivity('Source configuration change', `Removed ${item.sourceName}`, 'Removed');
    showToast(`Removed ${item.sourceName} from local configuration.`);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#DCE3E8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-semibold text-[#172B3A]">Configured Sources &amp; Groups</h2>
          <p className="text-[12px] text-[#64748B]">
            Manage demonstration source labels and group settings. No real platform credentials or API keys are requested.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#087F75] text-white text-[13px] font-medium hover:bg-[#142B38] cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          Add Source / Group
        </button>
      </div>

      <div className="bg-white border border-[#DCE3E8] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[960px]">
          <thead>
            <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
              <th className="py-3 px-3">Source Name</th>
              <th className="py-3 px-3">Platform</th>
              <th className="py-3 px-3">Group / Feed Name</th>
              <th className="py-3 px-3">Method &amp; Frequency</th>
              <th className="py-3 px-3">Account Label (Demo)</th>
              <th className="py-3 px-3">Last Collection</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
            {sourceConfig.map((sc) => (
              <tr key={sc.id} className="hover:bg-[#F8FAFC]">
                <td className="py-3 px-3 font-semibold text-[#172B3A]">{sc.sourceName}</td>
                <td className="py-3 px-3 text-[#087F75] font-medium whitespace-nowrap">{sc.platform}</td>
                <td className="py-3 px-3 text-[#64748B]">{sc.groupName}</td>
                <td className="py-3 px-3 text-[12px]">
                  <div className="text-[#172B3A]">{sc.collectionMethod}</div>
                  <div className="text-[#64748B]">{sc.frequency}</div>
                </td>
                <td className="py-3 px-3 text-[#172B3A]">{sc.accountLabel}</td>
                <td className="py-3 px-3 text-[#64748B] whitespace-nowrap">{sc.lastCollection}</td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <StatusLabel status={sc.active ? 'Active' : 'Inactive'} />
                </td>
                <td className="py-3 px-3 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(sc)}
                      className="p-1.5 border border-[#DCE3E8] bg-white text-[#172B3A] hover:bg-[#F4F6F8] cursor-pointer"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleActive(sc)}
                      className="p-1.5 border border-[#DCE3E8] bg-white text-[#172B3A] hover:bg-[#F4F6F8] cursor-pointer"
                      title={sc.active ? 'Disable' : 'Enable'}
                    >
                      <Power className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeConfig(sc)}
                      className="p-1.5 border border-[#DCE3E8] bg-white text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Source Configuration' : 'Add Source or Group (Demo)'}
      >
        <form onSubmit={handleSave} className="space-y-3 text-[13px]">
          <div>
            <label className="block text-[11px] uppercase text-[#64748B] mb-1">Source Name *</label>
            <input
              type="text"
              required
              value={form.sourceName}
              onChange={(e) => setForm((p) => ({ ...p, sourceName: e.target.value }))}
              className="w-full px-3 py-2 border border-[#DCE3E8]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase text-[#64748B] mb-1">Platform</label>
              <select
                value={form.platform}
                onChange={(e) => setForm((p) => ({ ...p, platform: e.target.value }))}
                className="w-full px-3 py-2 border border-[#DCE3E8] bg-white"
              >
                <option>WhatsApp</option>
                <option>Telegram</option>
                <option>Facebook</option>
                <option>Google Ads</option>
                <option>Meta Ads</option>
                <option>Newspapers</option>
                <option>Property Portals</option>
                <option>Authority Schemes</option>
                <option>Offline Listings</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase text-[#64748B] mb-1">Frequency</label>
              <select
                value={form.frequency}
                onChange={(e) => setForm((p) => ({ ...p, frequency: e.target.value }))}
                className="w-full px-3 py-2 border border-[#DCE3E8] bg-white"
              >
                <option>Daily</option>
                <option>Weekly</option>
                <option>Every 15 minutes</option>
                <option>Assisted capture</option>
                <option>On entry or upload</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[11px] uppercase text-[#64748B] mb-1">Group / Feed Name</label>
            <input
              type="text"
              value={form.groupName}
              onChange={(e) => setForm((p) => ({ ...p, groupName: e.target.value }))}
              className="w-full px-3 py-2 border border-[#DCE3E8]"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase text-[#64748B] mb-1">Sample Account Label (No Credentials)</label>
            <input
              type="text"
              value={form.accountLabel}
              onChange={(e) => setForm((p) => ({ ...p, accountLabel: e.target.value }))}
              className="w-full px-3 py-2 border border-[#DCE3E8]"
            />
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 border border-[#DCE3E8] bg-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#087F75] text-white font-medium cursor-pointer"
            >
              Save Configuration
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
