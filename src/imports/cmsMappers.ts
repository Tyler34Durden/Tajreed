import { FileText, Headphones, Image as ImageIcon, Layers, Palette, Play, Scale, Sparkles, Infinity, Users, Fingerprint, Eye, Scroll } from 'lucide-react';
import { getMediaUrl, richTextToPlainText } from './cms';

const iconMap: Record<string, any> = {
  file: FileText,
  text: FileText,
  audio: Headphones,
  sound: Headphones,
  image: ImageIcon,
  artwork: ImageIcon,
  play: Play,
  video: Play,
  layers: Layers,
  scale: Scale,
  sparkles: Sparkles,
  infinity: Infinity,
  palette: Palette,
  users: Users,
  fingerprint: Fingerprint,
  eye: Eye,
  scroll: Scroll,
};

export function cmsIcon(name: string | null | undefined, fallback = ImageIcon) {
  if (!name) return fallback;
  return iconMap[name.toLowerCase()] || fallback;
}

export function sortByOrder<T extends { order?: number }>(items: T[] = []) {
  return [...items].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

export function mapValue(item: any, index: number) {
  return {
    id: item.id || index + 1,
    title: item.title,
    ar_title: item.ar_title || item.arabic_title || '',
    desc: item.description || item.desc || '',
    colSpan: index % 3 === 0 ? 'md:col-span-2' : 'md:col-span-1',
    icon: cmsIcon(item.icon_name, Layers),
  };
}

export function mapDiscipline(item: any, index: number) {
  const colors = ['#9DCA59', '#E5E640', '#F0F0F0', '#FF4444'];
  return {
    name: item.name || item.title,
    ar: item.ar || item.ar_title || item.arabic_title || '',
    color: item.color || colors[index % colors.length],
  };
}

export function mapActivity(item: any) {
  return {
    title: item.title,
    desc: item.summary || item.description || '',
    ar: item.ar || item.ar_title || item.arabic_title || '',
    href: item.href || item.link || item.path || item.route || '',
  };
}

export function mapArtist(item: any, index: number) {
  const role = Array.isArray(item.roles) ? item.roles[0]?.label || item.roles[0]?.value || item.roles[0] : item.roles;
  return {
    name: item.name,
    role: role || 'Artist',
    quote: item.quote || richTextToPlainText(item.bio) || '',
    image: getMediaUrl(item.avatar) || '',
    icon: cmsIcon(item.icon_name, [Sparkles, Palette, Users, Fingerprint, Eye, Scroll][index % 6]),
  };
}

export function mapArtwork(item: any, index: number) {
  return {
    id: item.id || item.documentId || index + 1,
    title: item.title,
    artist: item.artist_credit || item.artist?.name || item.artist || 'Tajreed Artist',
    type: item.type || item.medium || 'Artwork',
    medium: item.medium || item.type || 'Mixed Media',
    year: String(item.year || new Date().getFullYear()),
    summary: item.summary || '',
    description: richTextToPlainText(item.description) || item.summary || '',
    dimensions: item.dimensions || 'Variable',
    collection_name: item.collection_name || 'Vol. 1: Origins',
    license: item.license || 'CC BY-NC-SA 4.0',
    img: getMediaUrl(item.images) || getMediaUrl(item.cover_image) || '',
    icon: cmsIcon(item.icon_name || item.type, ImageIcon),
  };
}

export function mapProduct(item: any, index: number) {
  return {
    id: item.id || index + 1,
    documentId: item.documentId,
    title: item.title,
    artist: item.artist || 'Tajreed',
    price: Number(item.price || 0),
    currency: item.currency || 'LYD',
    category: item.category || 'other',
    image: getMediaUrl(item.images) || '',
    description: richTextToPlainText(item.description) || item.summary || '',
    sizes: Array.isArray(item.sizes) ? item.sizes.map((size: any) => size.label || size.value || size) : undefined,
    stock: Number(item.stock || 0),
    rotation: item.rotation ?? ((index % 2 === 0 ? -1 : 1) * 2),
    scale: item.scale ?? 1,
    offsetX: item.offsetX ?? 0,
    offsetY: item.offsetY ?? 0,
  };
}

export function mapCommunityProject(item: any) {
  const title = item.title || item.name || 'Community Project';
  const roles = String(title).split(/[x×/|]/).map((part) => part.trim()).filter(Boolean);
  const artists = Array.isArray(item.artists) ? item.artists.map((artist: any) => artist.name).filter(Boolean) : [];
  return {
    name: title,
    ar: item.ar || item.ar_title || item.arabic_title || '',
    desc: item.summary || richTextToPlainText(item.description) || '',
    img: getMediaUrl(item.cover_image) || getMediaUrl(item.gallery) || '',
    collaborators: artists.length >= 2 ? artists : [item.creator_name || 'Tajreed Artist', 'Tajreed Community'],
    role1: roles[0] || 'Artist',
    role2: roles[1] || 'Collaborator',
  };
}

export function mapCollaboration(item: any, index: number) {
  return {
    id: item.id || index + 1,
    title: item.title,
    partner: item.partner_name || 'Tajreed Partner',
    year: item.year || '',
    category: item.category || 'Collaboration',
    image: getMediaUrl(item.cover_image) || getMediaUrl(item.partner_logo) || '',
    desc: item.summary || richTextToPlainText(item.description) || '',
    location: item.location || '',
    link: item.link || '#',
  };
}

export function mapExhibition(item: any, index: number) {
  const date = item.start_date ? new Date(item.start_date).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : '';
  const gallery = Array.isArray(item.gallery) ? item.gallery : [];
  return {
    id: item.id || index + 1,
    title: item.title,
    date,
    location: item.location || '',
    image: getMediaUrl(item.cover_image) || getMediaUrl(item.gallery) || '',
    desc: item.summary || richTextToPlainText(item.description) || '',
    curator: item.curator || 'Tajreed',
    about: richTextToPlainText(item.description) || item.summary || '',
    artworks: gallery.map((media: any, galleryIndex: number) => ({
      title: media.name || `${item.title} ${galleryIndex + 1}`,
      artist: item.artists?.[0]?.name || 'Tajreed Artist',
      image: getMediaUrl(media) || '',
    })),
  };
}
