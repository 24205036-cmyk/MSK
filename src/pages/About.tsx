import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Phone, Utensils } from 'lucide-react';
import { BRAND, BRAND_STORY, PHONE_LINES, buildWhatsAppUrl } from '../data/brand';
import { LOCATIONS } from '../data/locations';
import { EditorialHeading, PageTransition } from '../components/PageTransition';
import { SeoHead } from '../components/SeoHead';
import { InstagramIcon, WhatsAppIcon } from '../components/Icons';

export function About() {
  const loc = LOCATIONS[0];

  return (
    <PageTransition>
      <SeoHead
        title="About Us & Our Story | Since 2016 | MSK Shahul Bhai Biryani"
        description="Founded in 2016 in Melapalayam, Tirunelveli. Read MSK Shahul Bhai Biryani's authentic story, culinary philosophy, dining details, and direct contact lines."
      />

      {/* Editorial About Hero */}
      <section className="editorial-grain border-b border-[#39291F]/10 bg-[#F2E5D0] pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <EditorialHeading
                eyebrow={`About MSK Shahul Bhai Biryani · Since ${BRAND.establishedYear}`}
                title={BRAND_STORY.title}
                accent={BRAND_STORY.accentWord}
                description={BRAND_STORY.closingStatement}
              />
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#C46B45]/35 bg-[#FFF9F0] p-2.5 shadow-lg">
                <img
                  src="/images/msk-shahul-bhai-restaurant-melapalayam-ambience.webp"
                  alt="Warm welcoming dining ambience at MSK Shahul Bhai Biryani in Melapalayam, Tirunelveli"
                  width={1300}
                  height={726}
                  className="aspect-[16/9] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Story & Visual Composition */}
      <section className="bg-[#FFF9F0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Sticky Visual Column */}
            <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-3xl border border-[#C46B45]/30 bg-[#F2E5D0] p-2.5 shadow-sm"
              >
                <img
                  src="/images/msk-shahul-bhai-biryani-founder.webp"
                  alt="Shahul Bhai, founder of MSK Shahul Bhai Biryani in Tirunelveli"
                  loading="lazy"
                  width={1024}
                  height={576}
                  className="aspect-[16/9] w-full rounded-2xl object-cover object-top"
                />
              </motion.div>

              <div className="rounded-3xl border border-[#39291F]/12 bg-[#F2E5D0]/70 p-8 text-center">
                <span className="inline-block rounded-full bg-[#C46B45] px-4 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#FFF9F0] uppercase">
                  Serving Since {BRAND.establishedYear}
                </span>
                <div className="my-6 flex justify-center">
                  <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#C46B45]/45 bg-[#FFF9F0] p-3 shadow-xs">
                    <img
                      src={BRAND.logoWebp}
                      alt="Official MSK Catering Service crest logo"
                      loading="lazy"
                      className="h-full w-auto object-contain"
                    />
                  </div>
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#39291F]">{BRAND.name}</h2>
                <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-[#C46B45] uppercase">
                  {BRAND.cateringBrand}
                </p>
                <p className="mt-4 font-serif text-lg italic text-[#39291F]/85">
                  “{BRAND.heritageTagline}”
                </p>
              </div>
            </div>

            {/* Right Authentic Brand Narrative */}
            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-5 rounded-3xl border border-[#39291F]/12 bg-[#F2E5D0]/45 p-7 sm:p-10">
                <span className="text-[11px] font-bold tracking-[0.24em] text-[#C46B45] uppercase">
                  Our Authentic Journey
                </span>
                {BRAND_STORY.paragraphs.map((para, i) => (
                  <p
                    key={i}
                    className={`leading-relaxed ${
                      i === 0
                        ? 'font-serif text-xl font-semibold text-[#39291F] sm:text-2xl'
                        : 'text-sm text-[#39291F]/80 sm:text-base'
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Three Authentic Brand Values */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {BRAND_STORY.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#C46B45]/25 bg-[#FFF9F0] p-5 shadow-xs"
                  >
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#C46B45] uppercase">
                      {pillar.label}
                    </span>
                    <h3 className="mt-1.5 font-serif text-xl font-bold text-[#39291F]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#39291F]/75">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Culinary Approach & Direct Dining Notice */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#39291F]/12 bg-[#F2E5D0]/55 p-6">
                  <div className="flex items-center gap-2.5 text-[#C46B45]">
                    <Utensils className="h-5 w-5" />
                    <h3 className="font-serif text-xl font-bold text-[#39291F]">
                      Visit &amp; Order Directly
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#39291F]/80 sm:text-sm">
                    {BRAND.orderingNotice}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#39291F]/12 bg-[#F2E5D0]/55 p-6">
                  <div className="flex items-center gap-2.5 text-[#C46B45]">
                    <Clock className="h-5 w-5" />
                    <h3 className="font-serif text-xl font-bold text-[#39291F]">
                      Kitchen Timings
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#39291F]/80 sm:text-sm">
                    <strong className="text-[#39291F]">{loc.mandiTiming}.</strong>{' '}
                    {loc.hoursNote}
                  </p>
                </div>
              </div>

              {/* Direct Contact Cards */}
              <div className="rounded-3xl border border-[#C46B45]/30 bg-[#FFF9F0] p-6 shadow-xs sm:p-8">
                <h3 className="font-serif text-2xl font-bold text-[#39291F]">
                  Connect Directly With Our Team
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {PHONE_LINES.map((phone) => (
                    <div
                      key={phone.id}
                      className="rounded-2xl border border-[#39291F]/12 bg-[#F2E5D0]/45 p-4"
                    >
                      <p className="text-[10px] font-bold tracking-[0.18em] text-[#C46B45] uppercase">
                        {phone.label}
                      </p>
                      <p className="mt-1.5 font-sans text-xl font-bold tabular-nums tracking-[0.02em] text-[#39291F]">
                        {phone.display}
                      </p>
                      <p className="mt-1 text-xs text-[#39291F]/70">{phone.note}</p>
                      <div className="mt-4 flex gap-2">
                        <a
                          href={phone.telHref}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#39291F] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#FFF9F0] uppercase hover:bg-[#C46B45]"
                        >
                          <Phone className="h-3 w-3" />
                          <span>Call</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(
                            'Hello MSK Shahul Bhai Biryani, I would like to enquire.',
                            phone.rawDigits
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#C46B45] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#FFF9F0] uppercase hover:bg-[#A64F32]"
                        >
                          <WhatsAppIcon className="h-3 w-3" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-[#39291F]/10 pt-5 text-xs font-medium text-[#39291F]/80">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#C46B45]"
                  >
                    <Mail className="h-4 w-4 text-[#C46B45]" />
                    <span>{BRAND.email}</span>
                  </a>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#C46B45]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#C46B45]" />
                    <span>{BRAND.instagramHandle}</span>
                  </a>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#C46B45]" />
                    <span>{loc.areaSummary}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
