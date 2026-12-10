/**
 * All the words and links on the website live in this file.
 * Edit here to change a service, a project or a contact detail.
 */

export type IconName = 'pin' | 'browser' | 'apps' | 'telegram' | 'phone' | 'mail' | 'linkedin';

export interface NavLink { label: string; path: string; }
export interface Outcome { icon: IconName; title: string; text: string; }
export interface Service { icon: IconName; title: string; outcome: string; items: string[]; note?: string; }
export interface Need { problem: string; solution: string; detail: string; }
export interface Reason { title: string; text: string; }
export interface Project {
  title: string;
  status: string;
  live: boolean;
  description: string;
  features: string[];
  visual: 'phone' | 'dashboard';
  caption: string;
  link?: { label: string; href: string };
  scope?: string;
}
export interface Channel { icon: IconName; label: string; value: string; href: string; external: boolean; }

export const NAV: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const BRAND_LINE = ['Build Your Digital Presence.', 'Simplify Your Business.', 'Grow with Technology.'];

export const OUTCOMES: Outcome[] = [
  { icon: 'pin', title: 'Be found online', text: 'Customers can find your shop, your location and how to contact you.' },
  { icon: 'browser', title: 'Show and sell online', text: 'A website or catalog where customers can browse your products any time.' },
  { icon: 'apps', title: 'Run your business with less manual work', text: 'Software built around the way your team already works.' },
];

export const SERVICES: Service[] = [
  {
    icon: 'pin',
    title: 'Digital Presence',
    outcome: 'Help customers find your business, see where you are, and reach you easily, with profiles that look professional.',
    items: [
      'Google Business Profile setup and optimization',
      'Google Maps business listing assistance',
      'Facebook Business Page setup',
      'TikTok business profile setup',
      'Contact details, links and profile information',
      'Basic guidance on collecting and managing customer reviews',
    ],
    note: "Verification, search ranking and reach are decided by each platform, so they can't be guaranteed.",
  },
  {
    icon: 'browser',
    title: 'Website & E-commerce',
    outcome: 'Give customers one place to view your products and services online, on any phone or computer.',
    items: [
      'Business websites',
      'Product catalog websites',
      'E-commerce websites and online stores',
      'Landing pages',
      'Responsive, mobile-friendly design',
      'Tools to manage your own products and content',
    ],
  },
  {
    icon: 'apps',
    title: 'Custom Software Solutions',
    outcome: 'Reduce manual work and keep your operations organized with software made for your business.',
    items: [
      'Inventory and product management systems',
      'Employee and workforce management systems',
      'Business management applications',
      'Reporting dashboards',
      'Workflow automation',
      'Custom applications based on your requirements',
    ],
  },
];

export const NEEDS: Need[] = [
  {
    problem: "Customers can't find my shop online.",
    solution: 'Digital presence setup.',
    detail: 'Your business appears on Google Maps with the right location, opening hours and contact details, and your Facebook and TikTok pages carry the same information.',
  },
  {
    problem: 'I want customers to see my products before they message me.',
    solution: 'A product catalog or online store.',
    detail: 'Customers browse photos, prices and availability on their phone, and you update the products yourself.',
  },
  {
    problem: 'We track everything by hand or in spreadsheets.',
    solution: 'A custom management system.',
    detail: 'Stock, staff or daily records are kept in one place, with reports you can check at any time.',
  },
  {
    problem: 'I have a website, but nobody looks after it.',
    solution: 'Hosting, maintenance and support.',
    detail: 'We keep it online, fix problems and make updates when your business changes.',
  },
];

export const SUPPORT: string[] = [
  'Domain registration and configuration assistance',
  'Website hosting and deployment',
  'Cloud and database setup',
  'SSL and basic security configuration',
  'Website maintenance and bug fixing',
  'System updates and technical support',
  'Technical consultation',
];

export const SUPPORT_NOTE =
  'Third-party costs such as domain names, hosting plans and paid subscriptions are separate from service fees unless we agree otherwise.';

export const REASONS: Reason[] = [
  { title: 'One point of contact', text: 'Your online presence and your software needs are handled in one place.' },
  { title: 'Built around your business', text: 'Solutions start from your real requirements, not from a template.' },
  { title: 'Mobile-friendly and practical', text: 'Made for the phones your customers and your staff use every day.' },
  { title: 'Support through every stage', text: 'Planning, development, deployment and the support that follows.' },
  { title: 'Real project experience', text: 'Including a product catalog already used by a clothing shop.' },
];

export const PROJECTS: Project[] = [
  {
    title: 'Clothing Catalog Platform',
    status: 'Live — used by a real clothing business',
    live: true,
    description:
      'A digital product catalog that helps a clothing shop showcase its products online and makes it easier for customers to browse product information.',
    features: [
      'Product photos and prices',
      'Available and pre-order filters',
      'Product search',
      'Khmer and English',
      'Made for browsing on a phone',
      'Opens inside Telegram',
      'Direct links to contact the shop',
      'Hosted and deployed for the shop',
    ],
    visual: 'phone',
    caption: 'Illustration of the catalog layout. Open the live catalog to see the real thing.',
    link: { label: 'View Live Catalog', href: 'https://clothing-catalog.pages.dev' },
  },
  {
    title: 'Worker Camp Management System',
    status: 'Business software · private system',
    live: false,
    description: 'A business management application for organizing worker accommodation and related camp operations.',
    features: [
      'Camp and accommodation setup',
      'Worker records and room assignment',
      'Check-in and check-out records',
      'Visitor records',
      'Dashboards and reports',
      'Role-based user access',
    ],
    visual: 'dashboard',
    caption: 'Illustration with sample data. Not a screenshot of the real system.',
    scope: "Built for a company's internal use, so the live system and its data are not shown publicly.",
  },
];

export const ABOUT = {
  name: 'Menghok Pich',
  role: 'Software developer · Phnom Penh, Cambodia',
  photo: 'images/menghok.jpg',
  lead: "I'm Menghok, a software developer focused on building practical digital and software solutions for businesses.",
  body: 'I work across web development, business applications, deployment, and digital presence setup. My goal is to understand real business needs and turn them into useful, maintainable technology solutions.',
  tech: [
    'C# and .NET / ASP.NET',
    'Angular and React',
    'TypeScript and JavaScript',
    'SQL databases',
    'APIs and integrations',
    'Hosting, deployment and CI/CD',
  ],
};

export const CHANNELS: Channel[] = [
  { icon: 'telegram', label: 'Telegram', value: '@Pich_Menghok', href: 'https://t.me/Pich_Menghok', external: true },
  { icon: 'phone', label: 'Phone', value: '085 885 450', href: 'tel:+85585885450', external: false },
  {
    icon: 'mail',
    label: 'Email',
    value: 'pichmenghok@gmail.com',
    href: 'mailto:pichmenghok@gmail.com?subject=Business%20enquiry%20for%20Menghok%20Digital',
    external: false,
  },
  { icon: 'linkedin', label: 'LinkedIn', value: 'Pich Menghok', href: 'https://www.linkedin.com/in/pich-menghok-1444b4288/', external: true },
];

/** Options in the contact form's "What do you need?" list. */
export const ENQUIRY_TOPICS = ['Digital Presence', 'Website & E-commerce', 'Custom Software', 'Hosting, maintenance or support', "I'm not sure yet"];
