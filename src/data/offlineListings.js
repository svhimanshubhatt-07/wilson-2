import { buildBaseListing } from './_seedHelper';

const ENTRY_METHODS = ['Direct Entry', 'Print Material'];
const PRINT_TYPES = ['Pamphlet', 'Hoarding', 'Poster', 'Brochure'];

export const OFFLINE_LISTINGS = Array.from({ length: 26 }, (_, i) => {
  const base = buildBaseListing('offline-listings', i);
  const entryMethod = ENTRY_METHODS[i % ENTRY_METHODS.length];
  const printMaterialType = entryMethod === 'Print Material' ? PRINT_TYPES[i % PRINT_TYPES.length] : 'Field Visit Form';

  return {
    ...base,
    entryMethod,
    printMaterialType,
    consentGiven: true,
    collectedBy: i % 2 === 0 ? 'Field Survey Team A' : 'Field Survey Team B',
  };
});
