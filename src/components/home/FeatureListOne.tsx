import { CheckIcon } from '@/icons';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const featureListData = [
  { id: 1, text: 'Custom software tailored to your business processes.' },
  { id: 2, text: 'AI-powered solutions for intelligent automation.' },
  { id: 3, text: 'Digital signature and cloud security services.' },
  { id: 4, text: 'Comprehensive hosting and email solutions.' },
];

const FeatureListOne = () => {
  return (
    <div className="w-full lg:w-2/5">
      <div className="mb-8 space-y-5 text-center max-[426px]:mb-5 max-[426px]:text-left sm:text-left">
        <RevealAnimation delay={0.1}>
          <span className="badge badge-yellow">Our Services</span>
        </RevealAnimation>
        <RevealAnimation delay={0.2}>
          <h2>
            High-Quality Software
            <br className="hidden lg:block" />
            Development Solutions
          </h2>
        </RevealAnimation>
      </div>

      <ul className="mb-14 list-none space-y-4 max-[426px]:mb-10">
        {featureListData.map((feature, index) => (
          <RevealAnimation key={feature.id} delay={0.3 + index * 0.1}>
            <li className="flex items-center gap-2">
              <span className="bg-secondary dark:bg-accent size-[18px] rounded-full">
                <CheckIcon />
              </span>
              <span className="text-secondary dark:text-accent">{feature.text}</span>
            </li>
          </RevealAnimation>
        ))}
      </ul>
      <RevealAnimation delay={0.6}>
        <div>
          <LinkButton
            href="/services"
            className="btn btn-white btn-lg sm:btn-xl dark:btn-transparent hover:btn-secondary dark:hover:btn-accent w-full sm:w-auto">
            View All Services
          </LinkButton>
        </div>
      </RevealAnimation>
    </div>
  );
};

FeatureListOne.displayName = 'FeatureListOne';
export default FeatureListOne;
