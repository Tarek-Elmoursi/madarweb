import { MobileMenuGroup } from '@/components/shared/mobile-menu/MobileMenu';

export const mobileMenuData: MobileMenuGroup[] = [
  {
    id: 'main',
    title: 'Menu',
    submenu: [
      { id: 'home', label: 'Home', href: '/' },
      { id: 'about', label: 'About', href: '/about' },
      { id: 'services', label: 'Services', href: '/services' },
      { id: 'products', label: 'Products', href: '/products' },
      { id: 'contact', label: 'Contact Us', href: '/contact-us' },
    ],
  },
];
