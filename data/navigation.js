export const navLinks = [
  { name: 'Components', href: '#features' },
  {
    name: 'Documentation',
    href: '#docs',
    hasDropdown: true,
    dropdownItems: [
      { name: 'Getting Started', href: '#docs' },
      { name: 'Components', href: '#features' },
      { name: 'Page Templates', href: '#dashboard' },
    ],
  },
  { name: 'Pricing', href: '#pricing' },
  {
    name: 'Resources',
    href: '#resources',
    hasDropdown: true,
    dropdownItems: [
      { name: 'Figma System', href: '#pricing' },
      { name: 'Chakra UI / Tailwind', href: '#pricing' },
      { name: 'Discord Community', href: '/' },
    ],
  },
];

export const rightNavItems = {
  livePreview: { name: 'Live Preview', href: '#dashboard' },
  cta: { name: 'Get started with PRO', href: '#pricing' },
};

export const footerNavigation = {
  resources: [
    { name: 'Boilerplate', href: '#pricing' },
    { name: 'Corporate Version', href: '#pricing' },
    { name: 'AI Template', href: '#pricing' },
    { name: 'Landing Kit', href: '#pricing' },
    { name: 'App Generator', href: '#pricing' },
    { name: 'Figma version', href: '#pricing' },
    { name: 'Affiliates', href: '#pricing', badge: 'EARN 30%' },
    { name: 'PRO Version', href: '#pricing' },
    { name: 'Blog', href: '#pricing' },
  ],
  support: [
    { name: 'Documentation', href: '#pricing', hasDropdown: true },
    { name: 'Contact Us', href: '#pricing' },
    { name: 'Support', href: '#pricing' },
  ],
  social: [
    { name: 'Github', href: '/' },
    { name: 'Twitter', href: '/' },
    { name: 'Instagram', href: '/' },
    { name: 'Facebook', href: '/' },
  ],
  legal: [
    { name: 'Terms & Conditions', href: '#pricing' },
    { name: 'Privacy Policy', href: '#pricing' },
    { name: 'License', href: '#pricing' },
    { name: 'Refund Policy', href: '#pricing' },
  ],
};
