import { INITIAL_CONTACTS } from './contacts';

export const PHONES = INITIAL_CONTACTS.flatMap((c) =>
  c.phones.map((p, idx) => ({
    id: `PH-${c.id}-${idx + 1}`,
    contactId: c.id,
    contactName: c.name,
    number: p.number,
    source: p.source,
    primary: p.primary,
  }))
);
