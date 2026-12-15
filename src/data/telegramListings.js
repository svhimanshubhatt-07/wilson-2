import { buildBaseListing } from './_seedHelper';
import { GROUPS } from './groups';

const TG_GROUPS = GROUPS.filter((g) => g.platform === 'Telegram');

export const TELEGRAM_LISTINGS = Array.from({ length: 26 }, (_, i) => {
  const base = buildBaseListing('telegram-groups', i);
  const grp = TG_GROUPS[i % TG_GROUPS.length];

  return {
    ...base,
    groupName: grp.name,
    sender: `@${base.contactName.toLowerCase().replace(/\s+/g, '_')}`,
    messageId: `MSG-${48100 + i}`,
    originalMessage: `[${grp.name}] ${base.title} | ${base.size} ${base.sizeUnit} | ${base.sectorOrVillage || 'Noida'}, ${base.zone || 'Gautam Buddh Nagar'}. ${base.hindiText || ''} Contact: ${base.phone || 'DM for number'}`,
    mediaType: i % 3 === 0 ? 'Photo + Text' : 'Text Only',
    messageUrl: `https://t-preview.example.com/c/${48100 + i}`,
    messageDate: `${base.publishedDate} ${10 + (i % 11)}:${String((i * 11) % 60).padStart(2, '0')}`,
  };
});
