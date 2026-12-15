export * from './locations';
export * from './propertyTypes';
export * from './sources';
export * from './groups';
export * from './keywords';
export * from './navigation';
export * from './sourceConfig';

export * from './googleAds';
export * from './googleBusinessListings';
export * from './metaAds';
export * from './facebookListings';
export * from './whatsappListings';
export * from './telegramListings';
export * from './newspaperListings';
export * from './propertyPortalListings';
export * from './authoritySchemes';
export * from './offlineListings';

export * from './properties';
export * from './contacts';
export * from './phones';
export * from './extractionReviews';
export * from './duplicateReviews';
export * from './mergeLogs';
export * from './sourceHealth';
export * from './users';
export * from './notes';
export * from './activityLogs';

import { GOOGLE_ADS } from './googleAds';
import { GOOGLE_BUSINESS_LISTINGS } from './googleBusinessListings';
import { META_ADS } from './metaAds';
import { FACEBOOK_LISTINGS } from './facebookListings';
import { WHATSAPP_LISTINGS } from './whatsappListings';
import { TELEGRAM_LISTINGS } from './telegramListings';
import { NEWSPAPER_LISTINGS } from './newspaperListings';
import { PROPERTY_PORTAL_LISTINGS } from './propertyPortalListings';
import { AUTHORITY_SCHEMES } from './authoritySchemes';
import { OFFLINE_LISTINGS } from './offlineListings';

export const ALL_INITIAL_LISTINGS = [
  ...GOOGLE_ADS,
  ...GOOGLE_BUSINESS_LISTINGS,
  ...META_ADS,
  ...FACEBOOK_LISTINGS,
  ...WHATSAPP_LISTINGS,
  ...TELEGRAM_LISTINGS,
  ...NEWSPAPER_LISTINGS,
  ...PROPERTY_PORTAL_LISTINGS,
  ...AUTHORITY_SCHEMES,
  ...OFFLINE_LISTINGS,
];
