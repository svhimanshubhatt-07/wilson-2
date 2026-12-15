import { buildBaseListing } from './_seedHelper';
import { GROUPS } from './groups';

const FB_GROUPS = GROUPS.filter((g) => g.platform === 'Facebook');

export const FACEBOOK_LISTINGS = Array.from({ length: 26 }, (_, i) => {
  const base = buildBaseListing('facebook-listings', i);
  const grp = FB_GROUPS[i % FB_GROUPS.length];
  const isMarketplace = grp.name.includes('Marketplace');

  return {
    ...base,
    groupName: grp.name,
    marketplaceOrGroup: isMarketplace ? 'Marketplace' : 'Facebook Group',
    postedBy: base.contactName,
    originalPost: `${base.hindiText ? base.hindiText + ' | ' : ''}${base.title} at ${base.sectorOrVillage || 'Noida Extension'}, ${base.zone || 'Greater Noida West'}. Size: ${base.size} ${base.sizeUnit}. Genuine buyers/tenants contact ${base.phone || 'via inbox'}.`,
    postUrl: `https://fb-preview.example.com/groups/${base.id.toLowerCase()}`,
  };
});
