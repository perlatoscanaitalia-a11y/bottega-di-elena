import { site } from './site';
import { icons } from './social-icons';

// Inserire solo URL HTTPS verificati. I campi vuoti non vengono mostrati.
const profiles = {
  Facebook: '',
  Instagram: '',
  TikTok: 'https://www.tiktok.com/@bottegadielena',
  Pinterest: '',
  YouTube: 'https://www.youtube.com/@bottegadielena'
};
const links = {
  WhatsApp: 'https://wa.me/' + site.phoneHref.replace(/\D/g, ''),
  ...profiles,
  'Google Maps': site.mapsUrl
};
const valid = (url: string) => URL.canParse(url) && url.startsWith('https://');
export const sameAs = Object.values(profiles).filter(valid);
export const socials = Object.entries(links).filter(([,url]) => valid(url))
  .map(([name,url]) => ({name,url,path:icons[name as keyof typeof icons]}));
