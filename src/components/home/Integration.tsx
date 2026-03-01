import { ArrowIcon } from '@/icons';
import integrationBg from '@public/images/ns-img-24.png';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const techData = [
  { id: 1, name: 'Quality Control', description: 'Highest standards of code quality and testing' },
  { id: 2, name: 'Proof of Concept', description: 'Validate ideas before full development' },
  { id: 3, name: 'Cost Awareness', description: 'Efficient solutions within your budget' },
  { id: 4, name: 'UI Prototyping', description: 'Beautiful interfaces with seamless UX' },
  { id: 5, name: 'Project Management', description: 'On-time delivery to your specifications' },
  { id: 6, name: 'Deployment & Maintenance', description: 'Smooth operation on all platforms' },
];

const Integration = () => {
  return (
    <section className="dark:bg-background-6 py-14 md:py-16 lg:py-[88px] xl:py-[100px]">
      <div className="bg-secondary relative z-0 mx-auto w-[95%] overflow-hidden rounded-4xl p-5 max-[426px]:w-[90%] max-[426px]:rounded-2xl max-[426px]:px-5 max-[426px]:py-8 sm:p-10 2xl:max-w-[1440px] 2xl:px-[100px] 2xl:py-[100px]">
        <div className="absolute inset-0 -z-10 h-full w-full">
          <Image quality={100} src={integrationBg} alt="integration bg" className="h-full w-full object-cover" />
        </div>
        <div className="mx-auto max-w-[850px]">
          <div className="mb-[112px] flex flex-col items-center gap-y-4 text-center max-[426px]:mb-10">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-blur text-ns-yellow mb-5 max-[426px]:mb-3">Web Technologies</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2 className="text-accent max-[426px]:text-heading-6 mx-auto max-w-[750px]">
                Advanced Web Application Development
              </h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="text-accent max-[426px]:text-tagline-2 max-w-[610px]">
                Development of advanced web applications is our specialty. We will successfully complete your project, no
                matter the size or requirements involved.
              </p>
            </RevealAnimation>
          </div>
          <div className="mb-14 grid grid-cols-1 gap-8 max-[426px]:mb-10 max-[426px]:gap-4 sm:gap-4 md:grid-cols-2 md:gap-8">
            {techData.map((item, index) => (
              <RevealAnimation key={item.id} delay={0.1 + index * 0.1}>
                <div className="group">
                  <Link
                    href="/services"
                    className="group-hover:shadow-1 flex justify-between rounded-[20px] bg-white/14 p-4 transition-all duration-500 ease-in-out group-hover:scale-[102%] max-[426px]:rounded-xl max-[426px]:p-3.5 md:p-4 lg:p-8">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary-500/30 flex size-14 shrink-0 items-center justify-center rounded-lg">
                        <span className="text-accent text-heading-6 font-bold">{item.id}</span>
                      </div>
                      <div className="transform transition-transform duration-500 group-hover:translate-x-1.5">
                        <h5 className="text-accent max-[426px]:text-heading-6">{item.name}</h5>
                        <p className="text-accent/60 max-[426px]:text-tagline-2">{item.description}</p>
                      </div>
                    </div>
                    <div className="bg-ns-green group-hover:bg-ns-green/90 group-hover:shadow-1 relative flex size-14 items-center justify-center overflow-hidden rounded-full transition-all duration-[600ms] ease-in-out max-[426px]:size-12">
                      <ArrowIcon className="absolute size-6 -translate-x-11 stroke-black opacity-0 transition-all duration-[600ms] ease-in-out group-hover:translate-x-0 group-hover:opacity-100" />
                      <ArrowIcon className="absolute size-6 translate-x-0 stroke-black opacity-100 transition-all duration-[600ms] ease-in-out group-hover:translate-x-10 group-hover:opacity-0" />
                    </div>
                  </Link>
                </div>
              </RevealAnimation>
            ))}
          </div>
          <RevealAnimation delay={0.7}>
            <div className="text-center">
              <LinkButton
                href="/contact-us"
                className="btn btn-xl btn-white dark:btn-transparent hover:btn-white-dark dark:hover:btn-white max-[526px]:btn-md max-[526px]:w-full">
                Get in Touch
              </LinkButton>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

Integration.displayName = 'Integration';
export default Integration;
