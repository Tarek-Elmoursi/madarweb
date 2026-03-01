import { CheckIcon } from '@/icons';
import aboutBg from '@public/images/ns-img-14.png';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const aboutListData = [
  {
    id: 1,
    text: 'Custom software tailored to your business requirements.',
  },
  {
    id: 2,
    text: 'Cutting-edge AI and machine learning solutions.',
  },
  {
    id: 3,
    text: 'Dedicated teams of skilled professionals working for you.',
  },
  {
    id: 4,
    text: 'Continuous product innovation and maintenance support.',
  },
];

const AboutList = () => {
  return (
    <RevealAnimation delay={0.3}>
      <div className="relative z-10 col-span-12">
        <div className="absolute top-0 right-0 bottom-0 left-0 -z-10 overflow-hidden rounded-[20px]">
          <Image src={aboutBg} alt="about bg" className="h-full w-full object-cover" />
        </div>
        <div className="grid grid-cols-2 gap-5 px-6 py-14 max-sm:grid-cols-1 max-sm:gap-10 max-sm:px-5 max-sm:py-8 md:px-11">
          <div className="about-content max-w-[500px]">
            <h5 className="text-accent max-sm:text-heading-6 mb-8">
              Software Development, Dedicated Teams & Product Development
            </h5>
            <LinkButton href="/contact-us" className="btn btn-md btn-white hover:btn-white-dark">
              Contact Us
            </LinkButton>
          </div>
          <div>
            <ul className="space-y-5 max-sm:space-y-3">
              {aboutListData.map((item) => (
                <li key={item.id} className="flex items-center gap-2 max-sm:gap-2.5">
                  <span className="bg-accent/17 size-5 rounded-full">
                    <CheckIcon className="dark:fill-accent" />
                  </span>
                  <span className="text-accent max-sm:text-tagline-2">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </RevealAnimation>
  );
};

AboutList.displayName = 'AboutList';
export default AboutList;
