import React, { useState } from 'react';
import { UserPlus, Edit2, UserX, UserCheck } from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { TODAY_IST } from '../../utils/formatters';
import StatusLabel from '../../components/common/StatusLabel';
import Modal from '../../components/common/Modal';

export default function UsersPage() {
  const { users, setUsers, logActivity, showToast } = usePropertyAI();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'Member' });

  const openInvite = () => {
    setEditingId(null);
    setForm({ name: '', email: '', role: 'Member' });
    setModalOpen(true);
  };

  const openEdit = (u) => {
    setEditingId(u.id);
    setForm({ name: u.name, email: u.email, role: u.role });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    if (editingId) {
      setUsers((prev) => prev.map((u) => (u.id === editingId ? { ...u, ...form } : u)));
      logActivity('User management', `Updated ${form.name} (${form.role})`, 'Saved');
      showToast(`Updated user ${form.name} (Demo).`);
    } else {
      setUsers((prev) => [
        {
          id: `USR-${Date.now().toString().slice(-3)}`,
          name: form.name.trim(),
          email: form.email.trim(),
          role: form.role,
          status: 'Active',
          invitedDate: TODAY_IST,
        },
        ...prev,
      ]);
      logActivity('User management', `Invited ${form.name} (${form.role})`, 'Invited (Demo)');
      showToast(`Added sample user ${form.name}. No real email was sent.`);
    }
    setModalOpen(false);
  };

  const toggleStatus = (u) => {
    const next = u.status === 'Active' ? 'Inactive' : 'Active';
    setUsers((prev) => prev.map((item) => (item.id === u.id ? { ...item, status: next } : item)));
    logActivity('User management', `${u.name} (${next})`, next);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#DCE3E8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-semibold text-[#172B3A]">Team &amp; Access Levels (UI Prototype)</h2>
          <p className="text-[12px] text-[#64748B]">
            Visual prototype supporting Administrator and Member roles. No real authentication or email delivery is active.
          </p>
        </div>
        <button
          type="button"
          onClick={openInvite}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#087F75] text-white text-[13px] font-medium hover:bg-[#142B38] cursor-pointer self-start"
        >
          <UserPlus className="w-4 h-4" />
          Invite User (Demo)
        </button>
      </div>

      <div className="bg-white border border-[#DCE3E8] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[760px]">
          <thead>
            <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
              <th className="py-3 px-4">User Name</th>
              <th className="py-3 px-3">Email</th>
              <th className="py-3 px-3">Access Level</th>
              <th className="py-3 px-3">Invited Date</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-[#F8FAFC]">
                <td className="py-3 px-4 font-semibold text-[#172B3A]">{u.name}</td>
                <td className="py-3 px-3 text-[#64748B]">{u.email}</td>
                <td className="py-3 px-3">
                  <StatusLabel status={u.role} variant={u.role === 'Administrator' ? 'info' : 'neutral'} />
                </td>
                <td className="py-3 px-3 text-[#64748B]">{u.invitedDate}</td>
                <td className="py-3 px-3">
                  <StatusLabel status={u.status} />
                </td>
                <td className="py-3 px-4 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(u)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#DCE3E8] bg-white text-[12px] hover:bg-[#F4F6F8] cursor-pointer"
                    >
                      <Edit2 className="w-3 h-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleStatus(u)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#DCE3E8] bg-white text-[12px] hover:bg-[#F4F6F8] cursor-pointer"
                    >
                      {u.status === 'Active' ? (
                        <>
                          <UserX className="w-3 h-3 text-[#B91C1C]" /> Deactivate
                        </>
                      ) : (
                        <>
                          <UserCheck className="w-3 h-3 text-[#15803D]" /> Activate
                        </>
                      )}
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
        title={editingId ? 'Edit User (Demo)' : 'Invite User (Demo)'}
      >
        <form onSubmit={handleSave} className="space-y-3 text-[13px]">
          <div>
            <label className="block text-[11px] uppercase text-[#64748B] mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full px-3 py-2 border border-[#DCE3E8]"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase text-[#64748B] mb-1">Email *</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full px-3 py-2 border border-[#DCE3E8]"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase text-[#64748B] mb-1">Access Level</label>
            <select
              value={form.role}
              onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
              className="w-full px-3 py-2 border border-[#DCE3E8] bg-white"
            >
              <option value="Administrator">Administrator</option>
              <option value="Member">Member</option>
            </select>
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
              {editingId ? 'Save Changes' : 'Add Demo User'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
