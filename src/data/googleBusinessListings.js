import { buildBaseListing } from './_seedHelper';

const CATEGORIES = ['Real Estate Agency', 'Builder', 'Property Broker', 'Land & Plot Consultant'];
const BUSINESS_NAMES = [
  'Shree Balaji Properties & Builders',
  'Noida Extension Home Solutions',
  'Yamuna Expressway Land Mart',
  'Mahalaxmi Estates Greater Noida',
  'Apex Square Commercial Advisors',
  'Jewar Aviation Property Hub',
  'Surajpur Industrial Realtors',
  'Sector 150 Luxury Homes Desk',
  'Alpha 1 Prime Associates',
  'Dadri Freehold Property Point',
  'Dankaur Green Farms Realty',
  'Techzone 4 Retail & Office Desk',
  'Gaur City Resale Specialists',
];

export const GOOGLE_BUSINESS_LISTINGS = Array.from({ length: 26 }, (_, i) => {
  const base = buildBaseListing('google-business', i);
  const businessName = `${BUSINESS_NAMES[i % BUSINESS_NAMES.length]}${i >= 13 ? ' (Branch II)' : ''}`;
  const category = CATEGORIES[i % CATEGORIES.length];

  return {
    ...base,
    title: businessName,
    businessName,
    businessCategory: category,
    address: `Shop ${12 + i}, ${base.sectorOrVillage || 'Sector 62'}, ${base.zone || 'Noida'}, Gautam Buddh Nagar, UP`,
    website: i % 3 === 0 ? `https://example-business-gbn.in/${i + 1}` : '',
    rating: i % 4 === 3 ? null : Number((4.0 + ((i % 9) * 0.1)).toFixed(1)),
    reviewCount: i % 4 === 3 ? 0 : 18 + i * 3,
    mapsUrl: `https://maps.example.com/?q=${encodeURIComponent(businessName + ' Gautam Buddh Nagar')}`,
  };
});
