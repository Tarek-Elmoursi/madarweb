import { FooterData } from '@/interface';

export const footerLinks: FooterData[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Products', href: '/products' },
      { label: 'Contact Us', href: '/contact-us' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'AI Solutions', href: '/services' },
      { label: 'Software Development', href: '/services' },
      { label: 'Web Technologies', href: '/services' },
      { label: 'Cloud Solutions', href: '/services' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'info@madar.it', href: 'mailto:info@madar.it' },
      { label: '+202-25161454', href: 'tel:+202-25161454' },
      { label: '+20-1000063064', href: 'tel:+20-1000063064' },
    ],
  },
];
