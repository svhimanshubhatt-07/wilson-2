import { LOCATIONS, PROJECTS_BY_ZONE } from './locations';
import { getPropertyImageByType } from '../assets/images/propertyImages';

const PROP_DEFS = [
  { id: 'PROP-01', title: '3 BHK Spacious Flat in Gaur City 2', type: 'Flat', tx: 'Sale', size: 1485, unit: 'Sq. Ft.', price: 8200000, locIdx: 16, status: 'Active' },
  { id: 'PROP-02', title: '2 BHK Ready to Move Apartment in Sector 75', type: 'Apartment', tx: 'Sale', size: 1120, unit: 'Sq. Ft.', price: 7400000, locIdx: 2, status: 'Active' },
  { id: 'PROP-03', title: '300 Sq. M. Residential Plot in YEIDA Sector 18', type: 'Residential Plot', tx: 'Sale', size: 300, unit: 'Sq. M.', price: 18500000, locIdx: 25, status: 'Active' },
  { id: 'PROP-04', title: '4 BHK Luxury Villa in Sector 150 Noida', type: 'Villa', tx: 'Sale', size: 3200, unit: 'Sq. Ft.', price: 34500000, locIdx: 1, status: 'Active' },
  { id: 'PROP-05', title: 'Commercial Retail Shop in Techzone 4', type: 'Shop', tx: 'Sale', size: 420, unit: 'Sq. Ft.', price: 6800000, locIdx: 17, status: 'Active' },
  { id: 'PROP-06', title: 'IT Office Space for Rent in Sector 62', type: 'Office', tx: 'Rent', size: 2400, unit: 'Sq. Ft.', price: 135000, locIdx: 0, status: 'Active' },
  { id: 'PROP-07', title: '2 Bigha Agricultural Land near Jewar Airport', type: 'Agricultural Land', tx: 'Sale', size: 2, unit: 'Bigha', price: 11000000, locIdx: 22, status: 'Under Review' },
  { id: 'PROP-08', title: 'Independent House 200 Sq. Yd. in Alpha 1', type: 'House', tx: 'Sale', size: 200, unit: 'Sq. Yd.', price: 22500000, locIdx: 8, status: 'Active' },
  { id: 'PROP-09', title: '3 BHK Builder Floor in Sector 44 Noida', type: 'Builder Floor', tx: 'Sale', size: 1850, unit: 'Sq. Ft.', price: 16500000, locIdx: 4, status: 'Active' },
  { id: 'PROP-10', title: 'Industrial Warehouse in Surajpur Site B', type: 'Warehouse', tx: 'Rent', size: 8500, unit: 'Sq. Ft.', price: 240000, locIdx: 12, status: 'Active' },
  { id: 'PROP-11', title: '120 Sq. M. Plot in YEIDA Sector 20', type: 'Residential Plot', tx: 'Sale', size: 120, unit: 'Sq. M.', price: 9600000, locIdx: 26, status: 'Active' },
  { id: 'PROP-12', title: '2 BHK Flat for Rent in Sector 137', type: 'Flat', tx: 'Rent', size: 1050, unit: 'Sq. Ft.', price: 26000, locIdx: 3, status: 'Active' },
  { id: 'PROP-13', title: 'Main Road Showroom in Sector 18 Noida', type: 'Showroom', tx: 'Rent', size: 1600, unit: 'Sq. Ft.', price: 320000, locIdx: 5, status: 'Active' },
  { id: 'PROP-14', title: '1 Acre Farmland near Dankaur Yamuna Expressway', type: 'Farmland', tx: 'Sale', size: 1, unit: 'Acre', price: 28000000, locIdx: 28, status: 'Under Review' },
  { id: 'PROP-15', title: '150 Sq. Yd. Freehold Plot in Bisrakh', type: 'Plots', tx: 'Sale', size: 150, unit: 'Sq. Yd.', price: 5400000, locIdx: 19, status: 'Active' },
  { id: 'PROP-16', title: '3 BHK Apartment in Beta 2 Greater Noida', type: 'Apartment', tx: 'Sale', size: 1620, unit: 'Sq. Ft.', price: 9500000, locIdx: 9, status: 'Active' },
  { id: 'PROP-17', title: 'Commercial Plot 500 Sq. M. near Pari Chowk', type: 'Commercial Plot', tx: 'Sale', size: 500, unit: 'Sq. M.', price: 62000000, locIdx: 13, status: 'Active' },
  { id: 'PROP-18', title: '2 BHK Builder Floor in Dadri GT Road', type: 'Builder Floor', tx: 'Sale', size: 950, unit: 'Sq. Ft.', price: 3800000, locIdx: 14, status: 'Active' },
  { id: 'PROP-19', title: '4 BHK Penthouse in Sector 78 Noida', type: 'Apartment', tx: 'Sale', size: 2950, unit: 'Sq. Ft.', price: 29000000, locIdx: 6, status: 'Active' },
  { id: 'PROP-20', title: '100 Sq. Yd. Residential Plot in Tappal Road Jewar', type: 'Plots', tx: 'Sale', size: 100, unit: 'Sq. Yd.', price: 2400000, locIdx: 24, status: 'Active' },
];

export const INITIAL_PROPERTIES = PROP_DEFS.map((p, idx) => {
  const loc = LOCATIONS[p.locIdx];
  const projects = PROJECTS_BY_ZONE[loc.zone] || ['Independent'];
  const project = projects[idx % projects.length];
  return {
    ...p,
    project,
    zone: loc.zone,
    sectorOrVillage: loc.sectorOrVillage,
    locationId: loc.id,
    propertyType: p.type,
    transactionType: p.tx,
    sizeUnit: p.unit,
    firstSeen: '2026-11-18',
    lastSeen: '2026-12-15',
    image: getPropertyImageByType(p.type),
    isSaved: idx % 4 === 0,
    priceHistory: [
      { date: '2026-11-18', price: Math.round(p.price * 0.96) },
      { date: '2026-12-02', price: Math.round(p.price * 0.98) },
      { date: '2026-12-15', price: p.price },
    ],
    specifications: {
      facing: idx % 2 === 0 ? 'North-East' : 'Park Facing',
      ownership: idx % 3 === 0 ? 'Freehold' : 'Leasehold (Authority)',
      possession: p.tx === 'Rent' ? 'Immediate' : 'Ready to Move',
      parking: '1 Covered Slot',
    },
  };
});
