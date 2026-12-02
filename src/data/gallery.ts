export type GalleryCategory =
  | 'all'
  | 'biryani'
  | 'mandi'
  | 'atmosphere'
  | 'catering';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  image: string;
  alt: string;
  aspect: 'tall' | 'wide' | 'square';
}

export const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photographs' },
  { id: 'biryani', label: 'Biryani & Specialties' },
  { id: 'mandi', label: 'Evening Mandi' },
  { id: 'atmosphere', label: 'Dining & Spice Craft' },
  { id: 'catering', label: 'Catering & Celebrations' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-hero-handi',
    title: 'From the Copper Handi',
    caption: 'Served hot at the table with aromatic steam and balanced whole spices.',
    category: 'biryani',
    categoryLabel: 'Biryani & Specialties',
    image: '/images/msk-shahul-bhai-biryani-tirunelveli-hero.webp',
    alt: 'Steaming authentic biryani prepared fresh at MSK Shahul Bhai Biryani',
    aspect: 'wide',
  },
  {
    id: 'gal-alfaham-mandi',
    title: 'Evening Alfaham Mandi',
    caption: 'Served fresh every evening from 6:30 PM onwards over fragrant long-grain rice.',
    category: 'mandi',
    categoryLabel: 'Evening Mandi',
    image: '/images/menu/msk-shahul-bhai-alfaham-mandi-tirunelveli.webp',
    alt: 'Arabian Alfaham Mandi served daily from 6:30 PM onwards in Melapalayam',
    aspect: 'square',
  },
  {
    id: 'gal-ambience',
    title: 'Warm Dining Ambience',
    caption: 'A welcoming dining setting in Melapalayam, Tirunelveli crafted for unhurried meals together.',
    category: 'atmosphere',
    categoryLabel: 'Dining & Spice Craft',
    image: '/images/msk-shahul-bhai-restaurant-melapalayam-ambience.webp',
    alt: 'Warm welcoming dining room inside MSK Shahul Bhai Biryani in Melapalayam, Tirunelveli',
    aspect: 'square',
  },
  {
    id: 'gal-wedding-catering',
    title: 'Celebration Banquet Spread',
    caption: 'Hammered copper handis flanked by roasted platters and brass accompaniments.',
    category: 'catering',
    categoryLabel: 'Catering & Celebrations',
    image: '/images/msk-shahul-bhai-wedding-catering-tirunelveli.webp',
    alt: 'Copper handis of biryani prepared for wedding catering in Tirunelveli',
    aspect: 'wide',
  },
];
