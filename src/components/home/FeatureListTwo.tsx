import RevealAnimation from '../animation/RevealAnimation';

const services = [
  {
    id: 1,
    title: 'Artificial Intelligence',
    description: 'Expert systems, NLP, speech recognition, and machine vision solutions.',
    color: 'bg-ns-yellow',
  },
  {
    id: 2,
    title: 'Web Digital Signature',
    description: 'High-level API for digital signature, authentication and time stamps.',
    color: 'bg-ns-green',
  },
  {
    id: 3,
    title: 'Sign Cloud',
    description: 'Server-side digital signature engine with HSM and encrypted DB.',
    color: 'bg-ns-cyan',
  },
  {
    id: 4,
    title: 'Database Management',
    description: 'Organizing data for compliance, security and high-performance applications.',
    color: 'bg-ns-yellow',
  },
  {
    id: 5,
    title: 'Security Solutions',
    description: 'Protecting information and software critical to your company.',
    color: 'bg-ns-green',
  },
  {
    id: 6,
    title: 'Application Solutions',
    description: 'Custom application development for your unique business challenges.',
    color: 'bg-ns-cyan',
  },
];

const FeatureListTwo = () => {
  return (
    <div className="bg-background-2 dark:bg-background-5 w-full rounded-[20px] p-5 max-[426px]:rounded-2xl md:p-8 lg:w-3/5 xl:p-[50px]">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {services.map((service, index) => (
          <RevealAnimation key={service.id} delay={0.3 + index * 0.05} direction="up">
            <div className="dark:bg-background-6 rounded-2xl bg-white p-6 max-[426px]:rounded-xl max-[426px]:p-5">
              <div className={`${service.color} mb-3 inline-block rounded-lg px-3 py-1`}>
                <span className="text-secondary text-tagline-2 font-medium">{service.title}</span>
              </div>
              <p className="text-tagline-2 max-[426px]:text-tagline-3">{service.description}</p>
            </div>
          </RevealAnimation>
        ))}
      </div>
    </div>
  );
};

FeatureListTwo.displayName = 'FeatureListTwo';
export default FeatureListTwo;
