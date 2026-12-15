import React, { useMemo, useState } from 'react';
import { Eye, Phone, ShieldCheck } from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { ZONES, SOURCE_MAP } from '../../data';
import SearchBar from '../../components/common/SearchBar';
import StatusLabel from '../../components/common/StatusLabel';
import Drawer from '../../components/common/Drawer';

export default function ContactsPage() {
  const { contacts, listings, properties, notes, addNote } = usePropertyAI();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [zoneFilter, setZoneFilter] = useState('All');
  const [selectedContact, setSelectedContact] = useState(null);
  const [noteInput, setNoteInput] = useState('');

  const enrichedContacts = useMemo(() => {
    return contacts.map((c) => {
      const linkedListings = listings.filter((l) => l.contactId === c.id);
      const propIds = [...new Set(linkedListings.map((l) => l.propertyId).filter(Boolean))];
      const linkedProperties = properties.filter((p) => propIds.includes(p.id));
      return {
        ...c,
        linkedListings,
        linkedProperties,
      };
    });
  }, [contacts, listings, properties]);

  const filtered = useMemo(() => {
    return enrichedContacts.filter((c) => {
      if (roleFilter !== 'All' && c.role !== roleFilter) return false;
      if (zoneFilter !== 'All' && c.zone !== zoneFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${c.name} ${c.role} ${c.phone} ${c.zone} ${c.rera || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [enrichedContacts, roleFilter, zoneFilter, search]);

  const activeContact = selectedContact
    ? enrichedContacts.find((c) => c.id === selectedContact.id) || selectedContact
    : null;

  const contactNotes = activeContact
    ? notes.filter((n) => n.targetType === 'contact' && n.targetId === activeContact.id)
    : [];

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#DCE3E8] p-4 flex flex-col md:flex-row gap-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search contacts by name, masked phone, RERA ID, or zone..."
          className="flex-1"
        />
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white"
        >
          <option value="All">All Roles</option>
          <option value="Owner">Owner</option>
          <option value="Broker">Broker</option>
          <option value="Builder">Builder</option>
          <option value="Authority">Authority</option>
        </select>
        <select
          value={zoneFilter}
          onChange={(e) => setZoneFilter(e.target.value)}
          className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white"
        >
          <option value="All">All Primary Zones</option>
          {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
        </select>
      </div>

      <div className="bg-white border border-[#DCE3E8] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[920px]">
          <thead>
            <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
              <th className="py-3 px-3">Contact Name</th>
              <th className="py-3 px-3">Role</th>
              <th className="py-3 px-3">Phone Numbers (Masked)</th>
              <th className="py-3 px-3 text-center">Properties</th>
              <th className="py-3 px-3 text-center">Listings</th>
              <th className="py-3 px-3">Primary Location</th>
              <th className="py-3 px-3">UP RERA No.</th>
              <th className="py-3 px-3">First / Last Seen</th>
              <th className="py-3 px-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-[#F8FAFC]">
                <td className="py-3 px-3 font-semibold text-[#172B3A]">{c.name}</td>
                <td className="py-3 px-3">
                  <StatusLabel status={c.role} variant="info" />
                </td>
                <td className="py-3 px-3 font-mono text-[12px] text-[#142B38]">
                  {c.phones.map((ph, idx) => (
                    <div key={idx}>{ph.number}</div>
                  ))}
                </td>
                <td className="py-3 px-3 text-center font-semibold text-[#142B38]">
                  {c.linkedProperties.length}
                </td>
                <td className="py-3 px-3 text-center font-semibold text-[#087F75]">
                  {c.linkedListings.length}
                </td>
                <td className="py-3 px-3 text-[#64748B]">{c.zone}</td>
                <td className="py-3 px-3 font-mono text-[12px] text-[#64748B]">
                  {c.rera || '—'}
                </td>
                <td className="py-3 px-3 text-[12px] text-[#64748B] whitespace-nowrap">
                  <div>{c.firstSeen}</div>
                  <div>{c.lastSeen}</div>
                </td>
                <td className="py-3 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedContact(c)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#142B38] text-white text-[12px] hover:bg-[#087F75] cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Drawer
        isOpen={Boolean(activeContact)}
        onClose={() => setSelectedContact(null)}
        title={activeContact?.name || ''}
        subtitle={activeContact ? `${activeContact.role} · Primary Zone: ${activeContact.zone}` : ''}
        widthClass="max-w-xl"
      >
        {activeContact && (
          <div className="space-y-5 text-[13px]">
            <div className="border border-[#DCE3E8] p-3.5 bg-[#F8FAFC] space-y-2">
              <div className="text-[12px] font-semibold uppercase text-[#64748B]">
                Phone Numbers &amp; Source Attribution
              </div>
              {activeContact.phones.map((ph, idx) => (
                <div key={idx} className="flex items-center justify-between bg-white border border-[#DCE3E8] px-3 py-2">
                  <div className="flex items-center gap-2 font-mono font-semibold text-[#142B38]">
                    <Phone className="w-3.5 h-3.5 text-[#087F75]" />
                    {ph.number}
                  </div>
                  <span className="text-[12px] text-[#64748B]">Captured via {ph.source}</span>
                </div>
              ))}
              {activeContact.rera && (
                <div className="flex items-center gap-1.5 text-[12px] text-[#15803D] pt-1">
                  <ShieldCheck className="w-4 h-4" />
                  UP RERA Registration: <strong className="font-mono">{activeContact.rera}</strong>
                </div>
              )}
            </div>

            <div className="border border-[#DCE3E8] p-3.5">
              <h4 className="text-[12px] font-semibold uppercase text-[#64748B] mb-2">
                Linked Canonical Properties ({activeContact.linkedProperties.length})
              </h4>
              <div className="divide-y divide-[#DCE3E8]">
                {activeContact.linkedProperties.map((p) => (
                  <div key={p.id} className="py-2">
                    <div className="font-medium text-[#172B3A]">{p.title}</div>
                    <div className="text-[11px] text-[#64748B]">{p.id} · {p.sectorOrVillage}, {p.zone}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#DCE3E8] p-3.5">
              <h4 className="text-[12px] font-semibold uppercase text-[#64748B] mb-2">
                Linked Source Listings ({activeContact.linkedListings.length})
              </h4>
              <div className="max-h-40 overflow-y-auto divide-y divide-[#DCE3E8] text-[12px]">
                {activeContact.linkedListings.slice(0, 12).map((l) => (
                  <div key={l.id} className="py-1.5 flex items-center justify-between">
                    <span className="font-mono text-[#64748B]">{l.id}</span>
                    <span className="text-[#087F75] font-medium">{SOURCE_MAP[l.sourceId]?.shortName}</span>
                    <span className="text-[#64748B]">{l.capturedDate}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#DCE3E8] p-3.5">
              <h4 className="text-[12px] font-semibold uppercase text-[#64748B] mb-2">Contact Activity History</h4>
              <div className="space-y-1.5 text-[12px]">
                {activeContact.activityHistory.map((act, idx) => (
                  <div key={idx} className="flex items-center justify-between text-[#172B3A]">
                    <span>{act.action}</span>
                    <span className="text-[#64748B]">{act.date}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#DCE3E8] p-3.5 space-y-2.5">
              <h4 className="text-[12px] font-semibold uppercase text-[#64748B]">Contact Notes</h4>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Add a note about this contact..."
                  className="flex-1 px-3 py-1.5 border border-[#DCE3E8]"
                />
                <button
                  type="button"
                  onClick={() => {
                    addNote('contact', activeContact.id, noteInput);
                    setNoteInput('');
                  }}
                  className="px-3 py-1.5 bg-[#087F75] text-white font-medium cursor-pointer"
                >
                  Save Note
                </button>
              </div>
              {contactNotes.map((n) => (
                <div key={n.id} className="p-2.5 bg-[#F8FAFC] border border-[#DCE3E8] text-[12px]">
                  <div>{n.text}</div>
                  <div className="text-[11px] text-[#64748B] mt-1">{n.author} · {n.date}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
