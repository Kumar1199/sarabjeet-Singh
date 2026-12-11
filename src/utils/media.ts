export const assetUrl = (path: string, base = import.meta.env.BASE_URL) => path ? `${base}${path.replace(/^\/+/, '')}` : undefined;
export const thumbnailUrl = (id: string, attempt: number) => `https://i.ytimg.com/vi/${id}/${['maxresdefault', 'sddefault', 'hqdefault'][attempt]}.jpg`;
export function contactLinks(contact: Record<string, string>) {
  const links: { label: string; href: string }[] = [];
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) links.push({ label: 'Email', href: `mailto:${contact.email}` });
  if (/^\+?[\d\s()-]+$/.test(contact.phone) && /^\d{7,15}$/.test(contact.phone.replace(/\D/g, ''))) links.push({ label: 'Phone', href: `tel:${contact.phone.replace(/[^+\d]/g, '')}` });
  if (/^\+?\d{7,15}$/.test(contact.whatsapp)) links.push({ label: 'WhatsApp', href: `https://wa.me/${contact.whatsapp.replace('+', '')}` });
  for (const key of ['instagram', 'youtube', 'vimeo']) { try { const url = new URL(contact[key]); if (url.protocol === 'https:') links.push({ label: key === 'youtube' ? 'YouTube' : key[0].toUpperCase() + key.slice(1), href: url.href }); } catch { /* Optional unset URL. */ } }
  return links;
}
