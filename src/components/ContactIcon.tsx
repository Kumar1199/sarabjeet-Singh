import { Mail, Phone, Instagram, Youtube, Video, ExternalLink } from 'lucide-react';
export default function ContactIcon({ label }: { label: string }) {
  if (label === 'WhatsApp') return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13.4 7.85L3 21l1.65-4.6A9 9 0 1 1 21 11.5Z"/><path d="m8.6 6.8 1.3 2.7-1 1c.7 1.6 1.9 2.8 3.5 3.5l1-1 2.7 1.3c.2.1.3.4.2.6-.5 1.3-1.5 1.8-2.8 1.5-3.5-.8-6.1-3.4-6.9-6.9-.3-1.3.2-2.3 1.4-2.9.3-.1.5 0 .6.2Z"/></svg>;
  const Icon = ({ Email: Mail, Phone, Instagram, YouTube: Youtube, Vimeo: Video } as Record<string, typeof Mail>)[label] || ExternalLink;
  return <Icon size={24} strokeWidth={1.5} aria-hidden="true"/>;
}
