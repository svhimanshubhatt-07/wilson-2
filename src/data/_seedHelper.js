import { LOCATIONS, PROJECTS_BY_ZONE } from './locations';
import { getPropertyImageByType } from '../assets/images/propertyImages';

// Deterministic date helper anchored to 2026-12-15 (Asia/Kolkata)
const DATES_LAST_30 = Array.from({ length: 30 }, (_, i) => {
  const d = new Date('2026-12-15T10:00:00+05:30');
  d.setDate(d.getDate() - i);
  return d.toISOString().slice(0, 10);
});

export const TODAY_STR = '2026-12-15';

export const SAMPLE_CONTACTS_SEED = [
  { id: 'CON-01', name: 'Rajesh Sharma', role: 'Broker', phone: '+91 98110 XX214', rera: 'UPRERAA91827', zone: 'Greater Noida West' },
  { id: 'CON-02', name: 'Amitabh Verma', role: 'Owner', phone: '+91 98712 XX409', rera: '', zone: 'Noida' },
  { id: 'CON-03', name: 'Suresh Chaudhary', role: 'Broker', phone: '+91 99104 XX882', rera: 'UPRERAA64510', zone: 'YEIDA' },
  { id: 'CON-04', name: 'Neha Gupta', role: 'Builder', phone: '+91 98185 XX130', rera: 'UPRERAPRM3021', zone: 'Noida' },
  { id: 'CON-05', name: 'Vikram Singh Bhati', role: 'Broker', phone: '+91 97176 XX551', rera: 'UPRERAA77102', zone: 'Greater Noida' },
  { id: 'CON-06', name: 'Pradeep Kumar', role: 'Owner', phone: '+91 98992 XX618', rera: '', zone: 'Greater Noida West' },
  { id: 'CON-07', name: 'Manoj Tiwari', role: 'Broker', phone: '+91 99581 XX342', rera: 'UPRERAA55290', zone: 'Jewar' },
  { id: 'CON-08', name: 'Anjali Agarwal', role: 'Builder', phone: '+91 98103 XX905', rera: 'UPRERAPRM4812', zone: 'Greater Noida' },
  { id: 'CON-09', name: 'Harishankar Yadav', role: 'Owner', phone: '+91 96504 XX773', rera: '', zone: 'Jewar' },
  { id: 'CON-10', name: 'Deepak Malhotra', role: 'Broker', phone: '+91 98114 XX289', rera: 'UPRERAA83911', zone: 'Noida' },
  { id: 'CON-11', name: 'Kavita Chauhan', role: 'Owner', phone: '+91 97118 XX440', rera: '', zone: 'Greater Noida' },
  { id: 'CON-12', name: 'YEIDA Helpdesk', role: 'Authority', phone: '0120-2395152', rera: '', zone: 'YEIDA' },
  { id: 'CON-13', name: 'GNIDA Allotment Cell', role: 'Authority', phone: '0120-2336046', rera: '', zone: 'Greater Noida' },
  { id: 'CON-14', name: 'Noida Authority Desk', role: 'Authority', phone: '0120-2425025', rera: '', zone: 'Noida' },
  { id: 'CON-15', name: 'Rakesh Bansal', role: 'Broker', phone: '+91 98109 XX651', rera: 'UPRERAA41092', zone: 'Noida' },
];

const PROPERTY_TEMPLATES = [
  { title: '3 BHK Spacious Flat in Gaur City 2', type: 'Flat', tx: 'Sale', size: 1485, unit: 'Sq. Ft.', price: 8200000, locIdx: 16, propId: 'PROP-01', hindi: 'गौर सिटी 2 में 3 बीएचके फ्लैट बिक्री हेतु उपलब्ध, पार्क फेसिंग, तुरंत कब्जा।' },
  { title: '2 BHK Ready to Move Apartment in Sector 75', type: 'Apartment', tx: 'Sale', size: 1120, unit: 'Sq. Ft.', price: 7400000, locIdx: 2, propId: 'PROP-02', hindi: 'सेक्टर 75 नोएडा में मेट्रो के पास 2 बीएचके रेडी टू मूव अपार्टमेंट।' },
  { title: '300 Sq. M. Residential Plot in YEIDA Sector 18', type: 'Residential Plot', tx: 'Sale', size: 300, unit: 'Sq. M.', price: 18500000, locIdx: 25, propId: 'PROP-03', hindi: 'यीडा सेक्टर 18 में 300 वर्ग मीटर का रजिस्टर्ड प्लॉट जेवर एयरपोर्ट के पास।' },
  { title: '4 BHK Luxury Villa in Sector 150 Noida', type: 'Villa', tx: 'Sale', size: 3200, unit: 'Sq. Ft.', price: 34500000, locIdx: 1, propId: 'PROP-04', hindi: '' },
  { title: 'Commercial Retail Shop in Techzone 4', type: 'Shop', tx: 'Sale', size: 420, unit: 'Sq. Ft.', price: 6800000, locIdx: 17, propId: 'PROP-05', hindi: 'टेकजोन 4 ग्रेटर नोएडा वेस्ट में मुख्य सड़क पर कमर्शियल दुकान।' },
  { title: 'IT Office Space for Rent in Sector 62', type: 'Office', tx: 'Rent', size: 2400, unit: 'Sq. Ft.', price: 135000, locIdx: 0, propId: 'PROP-06', hindi: '' },
  { title: '2 Bigha Agricultural Land near Jewar Airport', type: 'Agricultural Land', tx: 'Sale', size: 2, unit: 'Bigha', price: 11000000, locIdx: 22, propId: 'PROP-07', hindi: 'जेवर एयरपोर्ट दयानात्पुर के पास 2 बीघा कृषि भूमि, पक्की सड़क से जुड़ी।' },
  { title: 'Independent House 200 Sq. Yd. in Alpha 1', type: 'House', tx: 'Sale', size: 200, unit: 'Sq. Yd.', price: 22500000, locIdx: 8, propId: 'PROP-08', hindi: 'अल्फा 1 ग्रेटर नोएडा में 200 गज का बना हुआ मकान बिक्री के लिए।' },
  { title: '3 BHK Builder Floor in Sector 44 Noida', type: 'Builder Floor', tx: 'Sale', size: 1850, unit: 'Sq. Ft.', price: 16500000, locIdx: 4, propId: 'PROP-09', hindi: '' },
  { title: 'Industrial Warehouse in Surajpur Site B', type: 'Warehouse', tx: 'Rent', size: 8500, unit: 'Sq. Ft.', price: 240000, locIdx: 12, propId: 'PROP-10', hindi: 'सूरजपुर इंडस्ट्रियल एरिया में 8500 वर्ग फुट गोदाम किराए पर।' },
  { title: '120 Sq. M. Plot in YEIDA Sector 20', type: 'Residential Plot', tx: 'Sale', size: 120, unit: 'Sq. M.', price: 9600000, locIdx: 26, propId: 'PROP-11', hindi: '' },
  { title: '2 BHK Flat for Rent in Sector 137', type: 'Flat', tx: 'Rent', size: 1050, unit: 'Sq. Ft.', price: 26000, locIdx: 3, propId: 'PROP-12', hindi: 'सेक्टर 137 एक्सप्रेसवे के पास 2 बीएचके सेमी-फर्निश्ड फ्लैट किराए हेतु।' },
  { title: 'Main Road Showroom in Sector 18 Noida', type: 'Showroom', tx: 'Rent', size: 1600, unit: 'Sq. Ft.', price: 320000, locIdx: 5, propId: 'PROP-13', hindi: '' },
  { title: '1 Acre Farmland near Dankaur Yamuna Expressway', type: 'Farmland', tx: 'Sale', size: 1, unit: 'Acre', price: 28000000, locIdx: 28, propId: 'PROP-14', hindi: 'दनकौर यमुना एक्सप्रेसवे के पास 1 एकड़ फार्महाउस जमीन।' },
  { title: '150 Sq. Yd. Freehold Plot in Bisrakh', type: 'Plots', tx: 'Sale', size: 150, unit: 'Sq. Yd.', price: 5400000, locIdx: 19, propId: 'PROP-15', hindi: 'बिसरख नोएडा एक्सटेंशन में 150 गज का फ्रीहोल्ड प्लॉट।' },
  { title: '3 BHK Apartment in Beta 2 Greater Noida', type: 'Apartment', tx: 'Sale', size: 1620, unit: 'Sq. Ft.', price: 9500000, locIdx: 9, propId: 'PROP-16', hindi: '' },
  { title: 'Commercial Plot 500 Sq. M. near Pari Chowk', type: 'Commercial Plot', tx: 'Sale', size: 500, unit: 'Sq. M.', price: 62000000, locIdx: 13, propId: 'PROP-17', hindi: '' },
  { title: '2 BHK Builder Floor in Dadri GT Road', type: 'Builder Floor', tx: 'Sale', size: 950, unit: 'Sq. Ft.', price: 3800000, locIdx: 14, propId: 'PROP-18', hindi: 'दादरी जीटी रोड पर 2 बीएचके नया बिल्डर फ्लोर लोन सुविधा सहित।' },
  { title: '4 BHK Penthouse in Sector 78 Noida', type: 'Apartment', tx: 'Sale', size: 2950, unit: 'Sq. Ft.', price: 29000000, locIdx: 6, propId: 'PROP-19', hindi: '' },
  { title: '100 Sq. Yd. Residential Plot in Tappal Road Jewar', type: 'Plots', tx: 'Sale', size: 100, unit: 'Sq. Yd.', price: 2400000, locIdx: 24, propId: 'PROP-20', hindi: 'टप्पल रोड जेवर पर 100 गज का प्लॉट आसान किश्तों में।' },
];

export function buildBaseListing(sourceId, index, overrides = {}) {
  const tpl = PROPERTY_TEMPLATES[index % PROPERTY_TEMPLATES.length];
  const loc = LOCATIONS[tpl.locIdx];
  const projects = PROJECTS_BY_ZONE[loc.zone] || ['Independent'];
  const project = projects[index % projects.length];
  const contact = SAMPLE_CONTACTS_SEED[index % SAMPLE_CONTACTS_SEED.length];

  // Ensure ~3-4 listings per source fall on TODAY_STR (2026-12-15)
  const dayOffset = index < 4 ? 0 : (index * 3 + sourceId.length) % 28;
  const capturedDate = DATES_LAST_30[dayOffset];
  const pubOffset = Math.min(29, dayOffset + (index % 3));
  const publishedDate = DATES_LAST_30[pubOffset];

  const isViewed = dayOffset > 2 && index % 3 !== 0;
  const isSaved = index % 7 === 0;
  const reviewStatus = index % 9 === 0 ? 'Pending Review' : index % 11 === 0 ? 'Needs Info' : 'Approved';
  const missingPhone = index % 10 === 4;
  const missingLocation = index % 13 === 5;

  const priceVariance = 1 + ((index % 5) - 2) * 0.04;
  const price = Math.round((tpl.price * priceVariance) / 1000) * 1000;

  return {
    id: `${sourceId.toUpperCase().replace(/[^A-Z0-9]/g, '')}-${String(index + 1).padStart(3, '0')}`,
    sourceId,
    propertyId: tpl.propId,
    contactId: contact.id,
    contactName: contact.name,
    contactRole: contact.role,
    phone: missingPhone ? '' : contact.phone,
    title: `${tpl.title}${index >= PROPERTY_TEMPLATES.length ? ` (Unit ${index - 18})` : ''}`,
    project,
    zone: missingLocation ? '' : loc.zone,
    sectorOrVillage: missingLocation ? '' : loc.sectorOrVillage,
    locationId: loc.id,
    propertyType: tpl.type,
    transactionType: tpl.tx,
    size: tpl.size,
    sizeUnit: tpl.unit,
    price,
    capturedDate,
    publishedDate,
    isViewed,
    isSaved,
    reviewStatus,
    image: getPropertyImageByType(tpl.type),
    hindiText: tpl.hindi,
    description: `${tpl.type} available for ${tpl.tx.toLowerCase()} at ${project}, ${loc.sectorOrVillage}, ${loc.zone}, Gautam Buddh Nagar. Clear title, immediate site visit.`,
    ...overrides,
  };
}
