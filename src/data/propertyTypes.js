export const PROPERTY_CATEGORIES = [
  {
    category: 'Residential',
    types: ['Flat', 'Apartment', 'House', 'Villa', 'Builder Floor', 'Residential Plot'],
  },
  {
    category: 'Commercial',
    types: ['Shop', 'Office', 'Showroom', 'Warehouse', 'Commercial Plot'],
  },
  {
    category: 'Land',
    types: ['Agricultural Land', 'Farmland', 'Plots'],
  },
  {
    category: 'Authority Properties',
    types: ['Authority Schemes', 'Allotments', 'E-auctions'],
  },
];

export const ALL_PROPERTY_TYPES = PROPERTY_CATEGORIES.flatMap((c) => c.types);

export const SIZE_UNITS = ['Sq. Ft.', 'Sq. Yd.', 'Sq. M.', 'Bigha', 'Acre'];

export function getCategoryForType(type) {
  const found = PROPERTY_CATEGORIES.find((c) => c.types.includes(type));
  return found ? found.category : 'Residential';
}
