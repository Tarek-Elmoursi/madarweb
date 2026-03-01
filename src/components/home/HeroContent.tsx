import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const HeroContent = () => {
  return (
    <div className="main-container z-10 flex flex-col items-center text-center">
      <RevealAnimation delay={0.1}>
        <span className="badge badge-yellow mb-5">Technology Solutions & Services</span>
      </RevealAnimation>
      <RevealAnimation delay={0.2}>
        <h1 className="max-[426px]:text-heading-5 max-sm:text-heading-4 mb-4 font-medium max-[426px]:mb-2.5 max-sm:max-w-[450px]">
          We Turn Your Ideas
          <br className="hidden md:block" />
          Into Reality
        </h1>
      </RevealAnimation>
      <RevealAnimation delay={0.3}>
        <p className="mb-10 max-w-[625px] max-sm:max-w-[420px] sm:mb-14">
          Products include a range of solutions and services that cover technology. We deliver high-quality service and
          support for our valued customers satisfaction.
        </p>
      </RevealAnimation>
      <ul className="mb-7 flex flex-col gap-4 max-md:w-full md:mb-14 md:flex-row">
        <RevealAnimation delay={0.3} direction="left" offset={50}>
          <li>
            <LinkButton
              href="/services"
              className="btn max-md:btn-md btn-xl dark:btn-accent btn-secondary hover:btn-white dark:hover:btn-transparent w-full max-md:mx-auto md:w-auto">
              Our Services
            </LinkButton>
          </li>
        </RevealAnimation>
        <RevealAnimation delay={0.5} direction="left" offset={50}>
          <li>
            <LinkButton
              href="/contact-us"
              className="btn btn-white max-md:btn-md btn-xl hover:btn-secondary dark:btn-transparent dark:hover:btn-accent w-full max-md:mx-auto md:w-auto">
              Contact Us
            </LinkButton>
          </li>
        </RevealAnimation>
      </ul>
    </div>
  );
};

HeroContent.displayName = 'HeroContent';
export default HeroContent;
