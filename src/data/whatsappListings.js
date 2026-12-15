import { buildBaseListing } from './_seedHelper';
import { GROUPS } from './groups';

const WA_GROUPS = GROUPS.filter((g) => g.platform === 'WhatsApp');

export const WHATSAPP_LISTINGS = Array.from({ length: 26 }, (_, i) => {
  const base = buildBaseListing('whatsapp-groups', i);
  const grp = WA_GROUPS[i % WA_GROUPS.length];

  return {
    ...base,
    groupName: grp.name,
    senderName: `${base.contactName} (${base.contactRole})`,
    originalMessage: `*${base.transactionType.toUpperCase()} ALERT*\n${base.title}\nLocation: ${base.sectorOrVillage || 'Location pending'}, ${base.zone || 'GB Nagar'}\nSize: ${base.size} ${base.sizeUnit}\n${base.hindiText ? base.hindiText + '\n' : ''}Contact: ${base.phone || 'Not shared in message'}`,
    messageDate: `${base.publishedDate} ${9 + (i % 10)}:${String((i * 7) % 60).padStart(2, '0')} AM`,
  };
});
