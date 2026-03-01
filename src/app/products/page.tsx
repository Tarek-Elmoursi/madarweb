import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/LinkButton';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Products - Madar IT',
};

const products = [
  {
    id: 1,
    title: 'Hospital Management Platform',
    description:
      'Advanced, complete management software for hospital, clinic and medical institutes. Integrates and facilitates 7 types of user areas of a hospital.',
    color: 'from-blue-500 to-cyan-400',
    badge: 'Healthcare',
  },
  {
    id: 2,
    title: 'School Management Platform',
    description:
      'Management system for all types of educational institutions like schools and colleges. Integrates and facilitates 4 types of user accounts of a school.',
    color: 'from-green-500 to-emerald-400',
    badge: 'Education',
  },
  {
    id: 3,
    title: 'Learning Management Platform',
    description:
      'Cloud-based Learning Management System — the perfect software for running and managing your entire training program for schools and institutions.',
    color: 'from-purple-500 to-violet-400',
    badge: 'Education',
  },
  {
    id: 4,
    title: 'School Bus Tracking Platform',
    description:
      'Tracking a School Bus is a matter of caring for child safety whilst on their daily journeys to and from school. Real-time GPS tracking and parent notifications.',
    color: 'from-yellow-500 to-orange-400',
    badge: 'Transport',
  },
  {
    id: 5,
    title: 'Travel Agency Management Platform',
    description:
      'Travel web portal script designed for Travel Agencies & Tour Operators for booking packages online with comprehensive management tools.',
    color: 'from-teal-500 to-cyan-400',
    badge: 'Travel',
  },
  {
    id: 6,
    title: 'Customer Relationship Management',
    description:
      'CRM software that is a great fit for almost any company, freelancer or many other uses. Helps you look more professional and improve business performance.',
    color: 'from-pink-500 to-rose-400',
    badge: 'Business',
  },
  {
    id: 7,
    title: 'E-Commerce Platform',
    description:
      'Multi-Merchant E-commerce Software among the best selling in the market. Full-featured online store with payment processing and inventory management.',
    color: 'from-indigo-500 to-blue-400',
    badge: 'Commerce',
  },
  {
    id: 8,
    title: 'Enterprise Resource Planning',
    description:
      'Our ERP System manages HR, Finance, Sales, Purchase, and Email Notifications — everything you need to run your business efficiently in one platform.',
    color: 'from-amber-500 to-yellow-400',
    badge: 'Enterprise',
  },
  {
    id: 9,
    title: 'Augmented Reality App',
    description:
      'Augmented reality (AR) adds digital elements onto a smartphone camera, creating an illusion that holographic content is a part of the physical world around you.',
    color: 'from-fuchsia-500 to-pink-400',
    badge: 'Innovation',
  },
  {
    id: 10,
    title: 'Invoice Cloud Platform',
    description:
      'Easy cloud accounting software that helps you organise your finances in one place. Create and send custom online invoices and quotations for online payment.',
    color: 'from-emerald-500 to-green-400',
    badge: 'Finance',
  },
  {
    id: 11,
    title: 'Payment Gateway Platform',
    description:
      'A payment gateway service for e-commerce that authorizes credit card or direct payments processing for online retailers and e-businesses.',
    color: 'from-blue-600 to-indigo-400',
    badge: 'Finance',
  },
];

const page = () => {
  return (
    <main className="bg-background-1 dark:bg-background-6">
      {/* Hero Section */}
      <section className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]">
        <div className="main-container">
          <div className="mx-auto max-w-[780px] space-y-3 text-center">
            <RevealAnimation delay={0.2}>
              <span className="badge badge-yellow mb-5">Our Products</span>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <h2 className="font-medium">What&apos;s In Our Products</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p>
                Browse a comprehensive list of products designed to help you work, stay organised, get answers, keep in
                touch, grow your business and more.
              </p>
            </RevealAnimation>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px]">
        <div className="main-container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <RevealAnimation key={product.id} delay={0.1 + index * 0.05}>
                <div className="dark:bg-background-5 group flex h-full flex-col rounded-[20px] bg-white p-8 transition-all duration-300 hover:shadow-lg">
                  <div className="mb-4 flex items-center justify-between">
                    <div className={`bg-gradient-to-r ${product.color} flex size-12 items-center justify-center rounded-xl`}>
                      <span className="text-white text-heading-6 font-bold">{product.id}</span>
                    </div>
                    <span className="bg-background-3 dark:bg-background-7 rounded-full px-3 py-1 text-xs font-medium">
                      {product.badge}
                    </span>
                  </div>
                  <h5 className="mb-3">{product.title}</h5>
                  <p className="text-secondary/70 dark:text-accent/70 mb-6 flex-1">{product.description}</p>
                  <LinkButton
                    href="/contact-us"
                    className="btn btn-md btn-secondary dark:btn-transparent hover:btn-primary dark:hover:btn-accent w-full text-center">
                    Contact Us
                  </LinkButton>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary dark:bg-background-8 py-14 md:py-16 lg:py-[88px] xl:py-[100px]">
        <div className="main-container text-center">
          <RevealAnimation delay={0.1}>
            <h2 className="text-accent mx-auto mb-3 max-w-[700px]">
              Looking for a Custom Product?
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <p className="text-accent/60 mx-auto mb-8 max-w-[500px]">
              We can build custom solutions tailored to your specific business needs. Contact us to discuss your
              requirements.
            </p>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <LinkButton href="/contact-us" className="btn btn-xl btn-white hover:btn-white-dark">
              Get in Touch
            </LinkButton>
          </RevealAnimation>
        </div>
      </section>
    </main>
  );
};

export default page;
