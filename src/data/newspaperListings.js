import { buildBaseListing } from './_seedHelper';
import { PROPERTY_IMAGES } from '../assets/images/propertyImages';

const NEWSPAPERS = [
  { name: 'Times of India', edition: 'Noida & Greater Noida Times' },
  { name: 'Hindustan Times', edition: 'HT Estates NCR' },
  { name: 'Dainik Jagran', edition: 'गौतमबुद्ध नगर संस्करण' },
  { name: 'Amar Ujala', edition: 'नोएडा / ग्रेटर नोएडा सिटी' },
];

export const NEWSPAPER_LISTINGS = Array.from({ length: 26 }, (_, i) => {
  const base = buildBaseListing('newspaper-classifieds', i);
  const paper = NEWSPAPERS[i % NEWSPAPERS.length];
  const isHindiPaper = paper.name === 'Dainik Jagran' || paper.name === 'Amar Ujala';

  return {
    ...base,
    newspaperName: paper.name,
    edition: paper.edition,
    publicationDate: base.publishedDate,
    pageNumber: `Page ${4 + (i % 8)}`,
    adImage: PROPERTY_IMAGES.newspaper,
    rawAdText: isHindiPaper
      ? `${base.hindiText || base.title} स्थान: ${base.sectorOrVillage || 'नोएडा'}, ${base.zone || 'गौतमबुद्ध नगर'}। क्षेत्रफल: ${base.size} ${base.sizeUnit}। संपर्क: ${base.phone || 'कार्यालय में संपर्क करें'}`
      : `FOR ${base.transactionType.toUpperCase()}: ${base.title} at ${base.sectorOrVillage || 'Noida'}, ${base.zone || 'GB Nagar'}. Area ${base.size} ${base.sizeUnit}. Genuine inquiries: ${base.phone || 'Contact office'}.`,
  };
});
