import type { Metadata } from 'next';
import { Intro } from '@/components/intro/Intro';
import { Hero } from '@/components/home/Hero';
import { WhoWeAre } from '@/components/home/WhoWeAre';
import { ServicesList } from '@/components/home/ServicesList';
import { WorkGrid } from '@/components/home/WorkGrid';
import { Packages } from '@/components/home/Packages';
import { WhyAndProcess } from '@/components/home/WhyAndProcess';
import { AboutFaq } from '@/components/home/AboutFaq';
import { FinalCta } from '@/components/home/FinalCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildHomeJsonLd, canonicalFor } from '@/lib/seo';
import { siteContent } from '@/content/site';

const alternates = canonicalFor('/');

export const metadata: Metadata = {
  title: `${siteContent.name} | ${siteContent.slogan}`,
  description: siteContent.shortDescription,
  ...(alternates ? { alternates } : {}),
  openGraph: {
    title: `${siteContent.name} | ${siteContent.slogan}`,
    description: siteContent.shortDescription,
    url: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />
      <Intro />
      <Hero />
      <WhoWeAre />
      <ServicesList />
      <WorkGrid />
      <Packages />
      <WhyAndProcess />
      <AboutFaq />
      <FinalCta />
    </>
  );
}
