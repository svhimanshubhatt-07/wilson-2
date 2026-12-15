import { buildBaseListing } from './_seedHelper';

const PORTALS = ['99acres', 'MagicBricks', 'Housing.com', 'NoBroker'];

export const PROPERTY_PORTAL_LISTINGS = Array.from({ length: 26 }, (_, i) => {
  const base = buildBaseListing('property-portals', i);
  const portalName = PORTALS[i % PORTALS.length];

  return {
    ...base,
    portalName,
    originalListingUrl: `https://portal-preview.example.com/${portalName.toLowerCase().replace('.', '')}/${base.id.toLowerCase()}`,
  };
});
