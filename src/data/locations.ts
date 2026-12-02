export interface RestaurantLocation {
  id: string;
  name: string;
  subtitle: string;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  areaSummary: string;
  addressNote: string;
  hoursNote: string;
  mandiTiming: string;
  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
  coordinatesDms: string;
  primaryPhoneDisplay: string;
  primaryPhoneHref: string;
  secondaryPhoneDisplay: string;
  secondaryPhoneHref: string;
}

export const LOCATIONS: RestaurantLocation[] = [
  {
    id: 'melapalayam-tirunelveli',
    name: 'MSK Shahul Bhai Biryani',
    subtitle: 'Flagship Kitchen & Dining · Since 2016',
    locality: 'Melapalayam',
    city: 'Tirunelveli',
    state: 'Tamil Nadu',
    postalCode: '627005',
    country: 'India',
    areaSummary: 'Melapalayam, Tirunelveli, Tamil Nadu 627005, India',
    addressNote:
      'Exact street address to be confirmed by MSK Shahul Bhai Biryani — pinned directly via Google Maps.',
    hoursNote:
      'Opening hours to be confirmed — please call or message on WhatsApp before visiting.',
    mandiTiming: 'Mandi Specials served daily from 6:30 PM onwards',
    mapsDirectionsUrl: 'https://maps.app.goo.gl/CzxZ4NVBfi62fv8U7',
    mapsEmbedUrl: 'https://maps.google.com/maps?q=8.7007638,77.7174566&z=16&output=embed',
    coordinatesDms: `8°42'02.8"N 77°43'02.8"E`,
    primaryPhoneDisplay: '+91 78678 13000',
    primaryPhoneHref: 'tel:+917867813000',
    secondaryPhoneDisplay: '+91 78678 14000',
    secondaryPhoneHref: 'tel:+917867814000',
  },
];
