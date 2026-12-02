import { EditorialHeading, PageTransition } from '../components/PageTransition';
import { SeoHead } from '../components/SeoHead';
import { VideoGlassCard } from '../components/VideoGlassCard';
import { InteractiveBook } from '../components/InteractiveBook';
import { ProjectGalleryLine, ProjectGalleryItem } from '../components/ProjectGalleryLine';

const GALLERY_PORTFOLIO_ITEMS: ProjectGalleryItem[] = [
  {
    id: 'gp-interior',
    title: 'Melapalayam Dining Room',
    category: 'Restaurant Interior',
    description: 'Warm candlelit dining setting crafted for unhurried family meals together.',
    image: '/images/msk-shahul-bhai-restaurant-melapalayam-ambience.webp',
    alt: 'Warm candlelit dining room inside MSK Shahul Bhai Biryani in Melapalayam',
  },
  {
    id: 'gp-handi',
    title: 'Copper Handi Dum Biryani',
    category: 'Food Photography',
    description: 'Steaming authentic dum biryani served hot with whole spices and fried shallots.',
    image: '/images/msk-shahul-bhai-biryani-tirunelveli-hero.webp',
    alt: 'Steaming copper handi of authentic biryani at MSK Shahul Bhai Biryani',
  },
  {
    id: 'gp-mandi',
    title: 'Evening Alfaham Mandi',
    category: 'Food Photography',
    description: 'Arabian-style charcoal-grilled chicken served daily from 6:30 PM onwards.',
    image: '/images/menu/msk-shahul-bhai-alfaham-mandi-tirunelveli.webp',
    alt: 'Arabian Alfaham Mandi served fresh from 6:30 PM onwards',
  },
  {
    id: 'gp-prep',
    title: 'Whole Spice & Saffron Craft',
    category: 'Biryani Preparation',
    description: 'Star anise, green cardamom, cinnamon bark, cloves, and fragrant saffron tempering.',
    image: '/images/msk-shahul-bhai-whole-spice-biryani-craft.webp',
    alt: 'Whole biryani spices and saffron preparation in Tirunelveli',
  },
  {
    id: 'gp-catering',
    title: 'Grand Wedding Banquet',
    category: 'Catering Events',
    description: 'Hammered copper handis and celebratory spreads by MSK Catering Service.',
    image: '/images/msk-shahul-bhai-wedding-catering-tirunelveli.webp',
    alt: 'Copper handis prepared for wedding catering in Tirunelveli',
  },
  {
    id: 'gp-atmosphere',
    title: 'Celebration Feast Platter',
    category: 'Restaurant Atmosphere',
    description: 'Biryani paired with crisp Chicken 65, cooling raita, and traditional salna.',
    image: '/images/msk-shahul-bhai-feast-platter-tirunelveli.webp',
    alt: 'Celebration feast platter with starters, salna, and biryani',
  },
];

export function Gallery() {
  return (
    <PageTransition>
      <SeoHead
        title="Gallery | Food Photography & Restaurant Atmosphere | MSK Shahul Bhai Biryani"
        description="Explore authentic biryani photography, evening Arabian Mandi, whole spice preparation, Melapalayam dining atmosphere, and wedding catering feasts."
      />

      {/* Gallery Editorial Intro — Full-Bleed Background Image + Frosted Glass Card */}
      <section className="relative overflow-hidden border-b border-[#39291F]/15 bg-[#24160E] pt-28 pb-14 sm:pt-36 sm:pb-20">
        {/* Full-bleed background photograph */}
        <img
          src="/images/msk-shahul-bhai-restaurant-melapalayam-ambience.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#39291F]/55 via-[#39291F]/35 to-[#F2E5D0]/80"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="rounded-[2rem] border border-[#FFF9F0]/70 bg-[#FFF9F0]/72 p-6 shadow-[0_32px_80px_-24px_rgba(25,11,6,0.45)] backdrop-blur-xl sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <EditorialHeading
                  eyebrow="Luxury Food Photography Portfolio"
                  title="Visual"
                  accent="Chronicle"
                  description="Every steaming copper handi, evening Mandi platter, roasted spice temper, and wedding banquet captured directly from the MSK Shahul Bhai Biryani experience."
                />
              </div>

              <div className="lg:col-span-5">
                <VideoGlassCard variant="gallery" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Culinary Lookbook (Framer InteractiveBook) */}
      <section className="border-b border-[#39291F]/10 bg-[#F2E5D0]/65 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 text-center">
            <EditorialHeading
              align="center"
              eyebrow="Interactive Lookbook"
              title="Flip Through Our"
              accent="Culinary Story"
              description="Click the embossed lookbook or use the controls below to turn each page and explore our signature biryanis, evening Mandi, spice heritage, and Melapalayam dining room."
            />
          </div>

          <InteractiveBook />
        </div>
      </section>

      {/* Framer ProjectGalleryLine Portfolio */}
      <section className="bg-[#FFF9F0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8">
            <EditorialHeading
              eyebrow="Curated Visual Archive"
              title="Restaurant &"
              accent="Culinary Portfolio"
              description="Select a category tab below or click any photograph to inspect it in full screen."
            />
          </div>

          <ProjectGalleryLine
            items={GALLERY_PORTFOLIO_ITEMS}
            columns={3}
            aspectRatio="4 / 3"
            showDescriptions
          />
        </div>
      </section>
    </PageTransition>
  );
}
