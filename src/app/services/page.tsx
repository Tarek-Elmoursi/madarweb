import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/LinkButton';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Services - Madar IT',
};

const services = [
  {
    id: 1,
    title: 'Artificial Intelligence (AI)',
    description:
      'Artificial intelligence is the simulation of human intelligence processes by machines, especially computer systems. Specific applications of AI include expert systems, natural language processing, speech recognition and machine vision.',
    color: 'bg-ns-yellow',
  },
  {
    id: 2,
    title: 'Web Digital Signature',
    description:
      'An SDK that offers high-level API to effortlessly integrate digital signature, authentication and time stamp into any web-based Document Management System or Web Application.',
    color: 'bg-ns-green',
  },
  {
    id: 3,
    title: 'Sign Cloud',
    description:
      'Sign Cloud integrates a server side Digital Signature Engine, an Authentication Server, a certified Hardware Security Module (HSM) and an encrypted DB. End User key-pairs are generated on-board of the HSM in a secure environment.',
    color: 'bg-ns-cyan',
  },
  {
    id: 4,
    title: 'Database Management',
    description:
      'A database management system monitors and provides access to data throughout its lifecycle. It includes organizing data to ensure compliance, security and performance of data-driven applications.',
    color: 'bg-ns-yellow',
  },
  {
    id: 5,
    title: 'Hosting Solutions',
    description:
      'Provide users a similar application experience through their web browser as they have had with traditional desktop applications, with reliable uptime and performance.',
    color: 'bg-ns-green',
  },
  {
    id: 6,
    title: 'Email Solutions',
    description:
      'Cloud-based services deliver comprehensive email solutions for security, continuity and archiving, ensuring your business communications are always protected.',
    color: 'bg-ns-cyan',
  },
  {
    id: 7,
    title: 'Application Solutions',
    description:
      'We create custom application solutions that explain the challenge, our approach, why it was selected and how it was achieved for your specific business needs.',
    color: 'bg-ns-yellow',
  },
  {
    id: 8,
    title: 'Security Solutions',
    description:
      'The aim of our security solutions is to protect the information and software important for your company. Their loss or falling into the wrong hands could mean significant financial damage.',
    color: 'bg-ns-green',
  },
  {
    id: 9,
    title: 'Custom Software Development',
    description:
      'We offer high-quality, cost-effective and reliable software solutions that meet your specific requirements, budget and timeframe. From system analysis to design, coding and testing.',
    color: 'bg-ns-cyan',
  },
];

const developmentProcess = [
  { id: 1, title: 'Planning', description: 'Wireframes to screen designs established before writing code.' },
  { id: 2, title: 'Project Management', description: 'Ensuring projects are delivered on time to your specifications.' },
  { id: 3, title: 'UX and Design', description: 'Beautiful user interfaces with seamless user guidance.' },
  { id: 4, title: 'App Development', description: 'Applications that meet your expectations with quality and experience.' },
  { id: 5, title: 'QA and Testing', description: 'Thorough testing to ensure flawless and smooth operation.' },
  { id: 6, title: 'Deployment & Maintenance', description: 'Timely updates and smooth operation on all platforms.' },
];

const page = () => {
  return (
    <main className="bg-background-1 dark:bg-background-6">
      {/* Hero Section */}
      <section className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]">
        <div className="main-container">
          <div className="mx-auto max-w-[780px] space-y-3 text-center">
            <RevealAnimation delay={0.2}>
              <span className="badge badge-yellow mb-5">Our Services</span>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <h2 className="font-medium">High-Quality Software Solutions & Services</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p>
                We offer high-quality, cost-effective and reliable software solutions that meet your specific
                requirements, budget and timeframe.
              </p>
            </RevealAnimation>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px]">
        <div className="main-container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <RevealAnimation key={service.id} delay={0.1 + index * 0.05}>
                <div className="dark:bg-background-5 group h-full rounded-[20px] bg-white p-8 transition-all duration-300 hover:shadow-lg">
                  <div className={`${service.color} mb-4 inline-block rounded-lg px-4 py-1.5`}>
                    <span className="text-secondary text-tagline-2 font-medium">{service.title}</span>
                  </div>
                  <p className="text-secondary/70 dark:text-accent/70">{service.description}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="bg-background-3 dark:bg-background-7 py-14 md:py-16 lg:py-[88px] xl:py-[100px]">
        <div className="main-container">
          <div className="mb-16 text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-yellow mb-5">Development</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2 className="mx-auto max-w-[600px]">Web Technologies & Development</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="mx-auto mt-3 max-w-[600px]">
                Development of advanced web applications is our specialty and we will successfully complete your
                project, no matter the size or requirements involved.
              </p>
            </RevealAnimation>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {developmentProcess.map((step, index) => (
              <RevealAnimation key={step.id} delay={0.1 + index * 0.1}>
                <div className="dark:bg-background-5 rounded-[20px] bg-white p-8">
                  <div className="bg-primary-500 mb-4 flex size-12 items-center justify-center rounded-full">
                    <span className="text-white text-heading-6 font-bold">{step.id}</span>
                  </div>
                  <h5 className="mb-2">{step.title}</h5>
                  <p className="text-secondary/70 dark:text-accent/70">{step.description}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-16 lg:py-[88px] xl:py-[100px]">
        <div className="main-container text-center">
          <RevealAnimation delay={0.1}>
            <h2 className="mx-auto mb-3 max-w-[700px]">
              Need a custom solution for your business?
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <p className="mx-auto mb-8 max-w-[500px]">
              Contact us today to discuss your project requirements and get a free consultation.
            </p>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <LinkButton
              href="/contact-us"
              className="btn btn-primary hover:btn-white-dark dark:hover:btn-white btn-xl">
              Get in Touch
            </LinkButton>
          </RevealAnimation>
        </div>
      </section>
    </main>
  );
};

export default page;
