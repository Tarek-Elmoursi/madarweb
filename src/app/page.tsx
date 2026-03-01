import About from '@/components/home/About';
import Feature from '@/components/home/Feature';
import Hero from '@/components/home/Hero';
import Integration from '@/components/home/Integration';
import Reviews from '@/components/home/Reviews';
import Work from '@/components/home/Work';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Madar IT - We Turn Your Ideas Into Reality',
};

const page = () => {
  return (
    <main>
      <Hero />
      <About />
      <Work />
      <Feature />
      <Integration />
      <Reviews />
    </main>
  );
};
export default page;
