import { CheckIcon } from '@/icons';
import roundImageImg from '@public/images/ns-img-73.png';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const principles = [
  { id: 1, label: 'Quality and Innovation First' },
  { id: 2, label: 'Customer Satisfaction Always' },
  { id: 3, label: 'Security as a Standard' },
];

const FinanceIntro = () => {
  return (
    <section className="overflow-hidden py-12 md:py-32 lg:py-40 xl:py-48 2xl:py-[200px]">
      <div className="main-container flex flex-col-reverse items-center gap-x-24 gap-y-12 lg:flex-row">
        <div className="relative flex w-full justify-start overflow-hidden md:flex-1 lg:w-auto">
          <RevealAnimation delay={0.2}>
            <Image src={roundImageImg} alt="Madar IT Values" className="h-auto w-full max-w-[450px]" />
          </RevealAnimation>
        </div>
        <div className="flex flex-col md:flex-1 lg:items-start lg:text-left">
          <RevealAnimation delay={0.2}>
            <h2 className="mb-3">Our Values Shape Everything We Build</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <p className="mb-6">
              At Madar IT, our values serve as the foundation for how we approach every project. They influence our
              decisions, guide our development process, and define the quality of solutions we deliver.
            </p>
          </RevealAnimation>
          <ul className="mb-10 space-y-2 md:mb-14 md:space-y-3.5">
            {principles.map((item, idx) => (
              <RevealAnimation key={item.id} delay={0.4 + idx * 0.1}>
                <li className="text-tagline-1 dark:text-accent flex items-center gap-3 font-medium">
                  <span className="bg-secondary dark:bg-accent/10 flex size-[18px] items-center justify-center rounded-full">
                    <CheckIcon />
                  </span>
                  {item.label}
                </li>
              </RevealAnimation>
            ))}
          </ul>
          <RevealAnimation delay={0.7}>
            <div>
              <LinkButton
                href="/contact-us"
                className="btn btn-secondary hover:btn-white dark:btn-white-dark btn-xl mx-auto block w-full md:inline-block md:w-auto">
                Contact Us
              </LinkButton>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

FinanceIntro.displayName = 'FinanceIntro';
export default FinanceIntro;
