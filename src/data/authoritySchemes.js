import { buildBaseListing } from './_seedHelper';
import { PROPERTY_IMAGES } from '../assets/images/propertyImages';

const AUTHORITIES = ['Noida Authority', 'GNIDA', 'YEIDA'];
const SCHEME_TYPES = ['Allotment', 'E-auction'];
const CATEGORIES = ['Authority Schemes', 'Allotments', 'E-auctions'];
const STATUSES = ['Open for Application', 'Upcoming', 'Bidding Active', 'Closed'];

const SCHEME_NAMES = [
  'YEIDA Residential Plot Scheme RPS-08/2026',
  'GNIDA Commercial Built-up Shop E-Auction',
  'Noida Authority Sector 44 Residential Plot Allotment',
  'YEIDA Sector 22D Industrial & Institutional Plots',
  'GNIDA Beta-2 & Alpha-1 Group Housing E-Auction',
  'Noida Authority Sector 18 Commercial Kiosk Scheme',
  'YEIDA Sector 18 Pocket-7A Affordable Plot Draw',
  'GNIDA Surajpur Industrial Plot Allotment Phase III',
];

export const AUTHORITY_SCHEMES = Array.from({ length: 26 }, (_, i) => {
  const auth = AUTHORITIES[i % AUTHORITIES.length];
  const zone = auth === 'Noida Authority' ? 'Noida' : auth === 'GNIDA' ? 'Greater Noida' : 'YEIDA';
  const schemeType = SCHEME_TYPES[i % SCHEME_TYPES.length];
  const category = CATEGORIES[i % CATEGORIES.length];
  const status = STATUSES[i % STATUSES.length];
  const schemeName = `${SCHEME_NAMES[i % SCHEME_NAMES.length]}${i >= 8 ? ` (Batch ${Math.floor(i / 8) + 1})` : ''}`;

  const base = buildBaseListing('authority-schemes', i, {
    title: schemeName,
    propertyType: category,
    transactionType: 'Sale',
    zone,
    sectorOrVillage: auth === 'YEIDA' ? 'YEIDA Sector 18' : auth === 'GNIDA' ? 'Alpha 1' : 'Sector 44',
    contactName: `${auth} Allotment Cell`,
    contactRole: 'Authority',
    phone: auth === 'YEIDA' ? '0120-2395152' : auth === 'GNIDA' ? '0120-2336046' : '0120-2425025',
    image: PROPERTY_IMAGES.authority,
    size: 120 + (i % 5) * 80,
    sizeUnit: 'Sq. M.',
    price: 4500000 + (i % 7) * 3200000,
  });

  return {
    ...base,
    authorityName: auth,
    schemeName,
    schemeType,
    propertyCategory: category,
    reservePrice: base.price,
    applicationStartDate: '2026-12-01',
    applicationClosingDate: status === 'Closed' ? '2026-12-10' : '2026-12-28',
    auctionDate: schemeType === 'E-auction' ? '2027-01-06' : 'Draw on 2027-01-12',
    schemeStatus: status,
    noticeSummary: `Demonstration record: ${auth} invites applications for ${schemeType.toLowerCase()} of ${base.size} ${base.sizeUnit} plots/units in ${base.sectorOrVillage}, ${zone}.`,
  };
});
