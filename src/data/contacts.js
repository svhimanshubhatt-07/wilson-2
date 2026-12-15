import { SAMPLE_CONTACTS_SEED } from './_seedHelper';

export const INITIAL_CONTACTS = SAMPLE_CONTACTS_SEED.map((c, idx) => ({
  ...c,
  phones: [
    { number: c.phone, source: idx % 2 === 0 ? 'WhatsApp Groups' : 'Property Portals', primary: true },
    ...(idx % 3 === 0 ? [{ number: `+91 97110 XX${300 + idx}`, source: 'Newspaper Classifieds', primary: false }] : []),
  ],
  firstSeen: '2026-11-16',
  lastSeen: '2026-12-15',
  activityHistory: [
    { date: '2026-12-15', action: 'Listing sighting captured from source feed' },
    { date: '2026-12-08', action: 'Phone number verified in local directory' },
  ],
}));
