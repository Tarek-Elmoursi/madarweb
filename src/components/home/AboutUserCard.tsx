import RevealAnimation from '../animation/RevealAnimation';

const certifications = [
  { name: 'Apple', desc: 'Developers Certificate' },
  { name: 'Google', desc: 'Developers Certificate' },
  { name: 'Microsoft', desc: 'Certified Partner' },
  { name: 'Unity', desc: 'Unity Certified' },
];

const AboutUserCard = () => {
  return (
    <RevealAnimation delay={0.5}>
      <div className="dark:bg-background-5 col-span-6 rounded-[20px] bg-white max-md:col-span-12">
        <div className="bg-secondary dark:bg-background-9 rounded-xl p-5 sm:p-8">
          <h6 className="text-ns-cyan text-heading-6 mb-4 font-bold">Our Certifications</h6>
          <div className="grid grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div key={cert.name} className="rounded-xl bg-white/10 p-4">
                <h5 className="text-accent max-sm:text-heading-6">{cert.name}</h5>
                <p className="text-accent/60 max-sm:text-tagline-2">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-[375px] py-8 text-center max-lg:px-6 max-lg:py-6 max-lg:text-left">
          <h5 className="max-lg:text-heading-6 mb-2">Customer Satisfaction First</h5>
          <p className="max-lg:text-tagline-2 px-1 sm:px-0">
            Madar IT aims to provide excellent customer satisfaction. Follow-ups and maintenance are done after each
            service to ensure software and solutions function properly.
          </p>
        </div>
      </div>
    </RevealAnimation>
  );
};

AboutUserCard.displayName = 'AboutUserCard';
export default AboutUserCard;
