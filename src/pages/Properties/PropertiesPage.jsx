import React, { useMemo, useState } from 'react';
import { Eye, Building2, Layers, Users } from 'lucide-react';
import { usePropertyAI } from '../../context/PropertyAIContext';
import { ZONES, ALL_PROPERTY_TYPES, SOURCE_MAP } from '../../data';
import { formatINR, formatLocation, formatSize } from '../../utils/formatters';
import SearchBar from '../../components/common/SearchBar';
import StatusLabel from '../../components/common/StatusLabel';
import Drawer from '../../components/common/Drawer';
import SaveButton from '../../components/listings/SaveButton';
import StatCard from '../../components/common/StatCard';

export default function PropertiesPage() {
  const {
    properties,
    listings,
    contacts,
    notes,
    addNote,
    toggleSaveProperty,
  } = usePropertyAI();

  const [search, setSearch] = useState('');
  const [zone, setZone] = useState('All');
  const [type, setType] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [noteInput, setNoteInput] = useState('');

  const enrichedProperties = useMemo(() => {
    return properties.map((p) => {
      const linkedListings = listings.filter((l) => l.propertyId === p.id);
      const contactIds = [...new Set(linkedListings.map((l) => l.contactId).filter(Boolean))];
      return {
        ...p,
        linkedListings,
        linkedContacts: contacts.filter((c) => contactIds.includes(c.id)),
        listingCount: linkedListings.length,
        contactCount: contactIds.length,
      };
    });
  }, [properties, listings, contacts]);

  const filtered = useMemo(() => {
    return enrichedProperties.filter((p) => {
      if (zone !== 'All' && p.zone !== zone) return false;
      if (type !== 'All' && p.propertyType !== type) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${p.id} ${p.title} ${p.project} ${p.zone} ${p.sectorOrVillage}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [enrichedProperties, zone, type, search]);

  const activeProp = selectedProperty
    ? enrichedProperties.find((p) => p.id === selectedProperty.id) || selectedProperty
    : null;

  const propNotes = activeProp
    ? notes.filter((n) => n.targetType === 'property' && n.targetId === activeProp.id)
    : [];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Canonical Properties" value={properties.length} icon={Building2} accentColor="#142B38" />
        <StatCard label="Linked Source Listings" value={listings.length} icon={Layers} accentColor="#087F75" />
        <StatCard label="Unique Contacts" value={contacts.length} icon={Users} accentColor="#15803D" />
      </div>

      <div className="bg-white border border-[#DCE3E8] p-4 flex flex-col md:flex-row gap-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search canonical properties by ID, title, project, or sector..."
          className="flex-1"
        />
        <select
          value={zone}
          onChange={(e) => setZone(e.target.value)}
          className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white"
        >
          <option value="All">All Zones</option>
          {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="px-3 py-2 text-[13px] border border-[#DCE3E8] bg-white"
        >
          <option value="All">All Types</option>
          {ALL_PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="bg-white border border-[#DCE3E8] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-[#F4F6F8] border-b border-[#DCE3E8] text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
              <th className="py-3 px-3">Property ID</th>
              <th className="py-3 px-3">Property Title</th>
              <th className="py-3 px-3">Location</th>
              <th className="py-3 px-3">Type</th>
              <th className="py-3 px-3">Size</th>
              <th className="py-3 px-3">Price</th>
              <th className="py-3 px-3 text-center">Source Listings</th>
              <th className="py-3 px-3 text-center">Contacts</th>
              <th className="py-3 px-3">First / Last Seen</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE3E8] text-[13px]">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-[#F8FAFC]">
                <td className="py-3 px-3 font-mono text-[12px] text-[#64748B]">{p.id}</td>
                <td className="py-3 px-3 max-w-[230px]">
                  <button
                    type="button"
                    onClick={() => setSelectedProperty(p)}
                    className="font-semibold text-[#172B3A] hover:text-[#087F75] text-left cursor-pointer"
                  >
                    {p.title}
                  </button>
                  <div className="text-[11px] text-[#64748B]">{p.project}</div>
                </td>
                <td className="py-3 px-3 text-[#64748B] whitespace-nowrap">
                  {formatLocation(p.sectorOrVillage, p.zone)}
                </td>
                <td className="py-3 px-3 whitespace-nowrap">
                  {p.propertyType} ({p.transactionType})
                </td>
                <td className="py-3 px-3 whitespace-nowrap">{formatSize(p.size, p.sizeUnit)}</td>
                <td className="py-3 px-3 font-semibold text-[#142B38] whitespace-nowrap">
                  {formatINR(p.price, p.transactionType)}
                </td>
                <td className="py-3 px-3 text-center font-semibold text-[#087F75]">{p.listingCount}</td>
                <td className="py-3 px-3 text-center font-semibold text-[#142B38]">{p.contactCount}</td>
                <td className="py-3 px-3 text-[12px] text-[#64748B] whitespace-nowrap">
                  <div>{p.firstSeen}</div>
                  <div>{p.lastSeen}</div>
                </td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <StatusLabel status={p.status} />
                </td>
                <td className="py-3 px-3 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    <SaveButton isSaved={p.isSaved} onToggle={() => toggleSaveProperty(p.id)} compact />
                    <button
                      type="button"
                      onClick={() => setSelectedProperty(p)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#142B38] text-white text-[12px] hover:bg-[#087F75] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Details
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Drawer
        isOpen={Boolean(activeProp)}
        onClose={() => setSelectedProperty(null)}
        title={activeProp?.title || ''}
        subtitle={activeProp ? `${activeProp.id} · ${activeProp.project} · ${formatLocation(activeProp.sectorOrVillage, activeProp.zone)}` : ''}
        widthClass="max-w-2xl"
      >
        {activeProp && (
          <div className="space-y-5 text-[13px]">
            <div className="border border-[#DCE3E8]">
              <img src={activeProp.image} alt={activeProp.title} className="w-full h-48 object-cover border-b border-[#DCE3E8]" />
              <div className="p-3.5 flex items-center justify-between bg-white">
                <div>
                  <div className="text-[11px] uppercase text-[#64748B]">Canonical Price</div>
                  <div className="text-[20px] font-bold text-[#142B38]">
                    {formatINR(activeProp.price, activeProp.transactionType)}
                  </div>
                </div>
                <SaveButton isSaved={activeProp.isSaved} onToggle={() => toggleSaveProperty(activeProp.id)} />
              </div>
            </div>

            {/* Specifications */}
            <div className="border border-[#DCE3E8] p-3.5 bg-[#F8FAFC]">
              <h4 className="text-[12px] font-semibold uppercase text-[#64748B] mb-2">Specifications</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div><span className="text-[#64748B] block text-[11px]">Size</span><strong>{formatSize(activeProp.size, activeProp.sizeUnit)}</strong></div>
                <div><span className="text-[#64748B] block text-[11px]">Facing</span><strong>{activeProp.specifications.facing}</strong></div>
                <div><span className="text-[#64748B] block text-[11px]">Ownership</span><strong>{activeProp.specifications.ownership}</strong></div>
                <div><span className="text-[#64748B] block text-[11px]">Possession</span><strong>{activeProp.specifications.possession}</strong></div>
              </div>
            </div>

            {/* Linked Contacts */}
            <div className="border border-[#DCE3E8] p-3.5">
              <h4 className="text-[12px] font-semibold uppercase text-[#64748B] mb-2">
                Linked Contacts ({activeProp.linkedContacts.length})
              </h4>
              <div className="divide-y divide-[#DCE3E8]">
                {activeProp.linkedContacts.map((c) => (
                  <div key={c.id} className="py-2 flex items-center justify-between">
                    <div>
                      <strong className="text-[#172B3A]">{c.name}</strong>{' '}
                      <span className="text-[12px] text-[#64748B]">({c.role})</span>
                    </div>
                    <span className="font-mono text-[#142B38]">{c.phone}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price History */}
            <div className="border border-[#DCE3E8] p-3.5">
              <h4 className="text-[12px] font-semibold uppercase text-[#64748B] mb-2">Price History</h4>
              <div className="flex flex-wrap gap-3">
                {activeProp.priceHistory.map((ph, idx) => (
                  <div key={idx} className="px-3 py-2 bg-[#F4F6F8] border border-[#DCE3E8]">
                    <div className="text-[11px] text-[#64748B]">{ph.date}</div>
                    <div className="font-semibold text-[#142B38]">{formatINR(ph.price, activeProp.transactionType)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Linked Source Listings */}
            <div className="border border-[#DCE3E8] p-3.5">
              <h4 className="text-[12px] font-semibold uppercase text-[#64748B] mb-2">
                Linked Source Listings ({activeProp.linkedListings.length})
              </h4>
              <div className="max-h-48 overflow-y-auto divide-y divide-[#DCE3E8]">
                {activeProp.linkedListings.map((l) => (
                  <div key={l.id} className="py-2 flex items-center justify-between gap-2 text-[12px]">
                    <div>
                      <span className="font-mono text-[#64748B] mr-2">{l.id}</span>
                      <span className="font-medium text-[#087F75]">{SOURCE_MAP[l.sourceId]?.shortName}</span>
                    </div>
                    <div className="text-[#64748B]">
                      {formatINR(l.price, l.transactionType)} · {l.capturedDate}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* User Notes */}
            <div className="border border-[#DCE3E8] p-3.5 space-y-2.5">
              <h4 className="text-[12px] font-semibold uppercase text-[#64748B]">Property Notes</h4>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Add a note about this property..."
                  className="flex-1 px-3 py-1.5 border border-[#DCE3E8]"
                />
                <button
                  type="button"
                  onClick={() => {
                    addNote('property', activeProp.id, noteInput);
                    setNoteInput('');
                  }}
                  className="px-3 py-1.5 bg-[#087F75] text-white font-medium cursor-pointer"
                >
                  Save Note
                </button>
              </div>
              <div className="space-y-2">
                {propNotes.map((n) => (
                  <div key={n.id} className="p-2.5 bg-[#F8FAFC] border border-[#DCE3E8] text-[12px]">
                    <div className="text-[#172B3A]">{n.text}</div>
                    <div className="text-[11px] text-[#64748B] mt-1">{n.author} · {n.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
