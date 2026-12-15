import { buildBaseListing } from './_seedHelper';

const PAGES = [
  'Noida Luxury Homes',
  'Greater Noida West Deals',
  'YEIDA & Jewar Plots Official Desk',
  'NCR Commercial Spaces',
  'Gautam Buddh Nagar Direct Properties',
];

export const META_ADS = Array.from({ length: 26 }, (_, i) => {
  const base = buildBaseListing('meta-ads', i);
  const platform = i % 2 === 0 ? 'Facebook' : 'Instagram';
  const pageName = PAGES[i % PAGES.length];

  return {
    ...base,
    metaPlatform: platform,
    advertiser: base.contactName,
    pageName,
    adTitle: `Featured ${base.propertyType}: ${base.title}`,
    adContent: `${base.hindiText ? base.hindiText + '\n' : ''}${base.description} Call ${base.phone || 'for details'}.`,
    hasVideo: i % 5 === 0,
    adUrl: `https://meta-preview.example.com/ads/${base.id.toLowerCase()}`,
    websiteUrl: `https://example-meta-landing.in/${base.id.toLowerCase()}`,
  };
});
