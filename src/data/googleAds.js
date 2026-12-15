import { buildBaseListing } from './_seedHelper';
import { INITIAL_KEYWORDS } from './keywords';

const ADVERTISERS = [
  'NCR Realty Advisors',
  'Yamuna Infra Estates',
  'Noida HomeFinders',
  'Jewar Land Corporation',
  'Gaurav Estate Consultants',
  'Apex Commercial Noida',
];

const AD_FORMATS = ['Search Text Ad', 'Responsive Display Ad', 'Video Preview Ad'];

export const GOOGLE_ADS = Array.from({ length: 26 }, (_, i) => {
  const base = buildBaseListing('google-ads', i);
  const advertiser = ADVERTISERS[i % ADVERTISERS.length];
  const format = AD_FORMATS[i % AD_FORMATS.length];
  const kw1 = INITIAL_KEYWORDS[i % INITIAL_KEYWORDS.length].text;
  const kw2 = INITIAL_KEYWORDS[(i + 2) % INITIAL_KEYWORDS.length].text;

  // Only include genuinely matching keywords based on zone/type
  const matchedKeywords = [kw1];
  if (i % 2 === 0) matchedKeywords.push(kw2);

  return {
    ...base,
    advertiserName: advertiser,
    adTitle: `${base.title} — Direct Site Visit & RERA Details`,
    adDescription: `${base.hindiText ? base.hindiText + ' ' : ''}Verified ${base.propertyType} in ${base.sectorOrVillage || 'Noida'}, ${base.zone || 'Gautam Buddh Nagar'}. Book a site visit today.`,
    adFormat: format,
    hasVideo: format === 'Video Preview Ad',
    matchedKeywords,
    websiteUrl: `https://example-realty-gbn.in/${base.id.toLowerCase()}`,
    originalAdUrl: `https://ads.example.com/preview/${base.id.toLowerCase()}`,
    firstShownDate: base.publishedDate,
    lastShownDate: base.capturedDate,
  };
});
