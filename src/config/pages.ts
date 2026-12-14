import type { LucideIcon } from 'lucide-react';
import {
  ContrastIcon,
  SwatchBookIcon,
  ClockIcon,
  FileDiffIcon,
  KeyRoundIcon,
  CalendarClockIcon,
  BlendIcon,
  BracesIcon,
  CodeIcon,
  FingerprintIcon,
  HashIcon,
  LinkIcon,
  RectangleEllipsisIcon,
  RegexIcon,
  ShieldIcon,
  Table2Icon,
  PaletteIcon,
} from 'lucide-react';

export type FilterCategory = 'all' | 'cryptography' | 'generators' | 'testing' | 'converters';

export type Page = {
  key: string;
  href: string;
  icon?: LucideIcon;
  category?: FilterCategory;
  showInSidebar: boolean;
};

export const pages: Page[] = [
  {
    key: 'pages.uuid',
    href: '/uuid',
    category: 'generators',
    icon: FingerprintIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.regex',
    href: '/regex',
    category: 'testing',
    icon: RegexIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.json',
    href: '/json',
    category: 'testing',
    icon: BracesIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.hash',
    href: '/hash',
    category: 'cryptography',
    icon: HashIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.csv',
    href: '/csv',
    category: 'converters',
    icon: Table2Icon,
    showInSidebar: true,
  },
  {
    key: 'pages.base64',
    href: '/base64',
    category: 'converters',
    icon: RectangleEllipsisIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.markdown',
    href: '/markdown',
    category: 'converters',
    icon: CodeIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.urlEncoder',
    href: '/url-encoder',
    category: 'converters',
    icon: LinkIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.color',
    href: '/color',
    category: 'converters',
    icon: PaletteIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.contrast',
    href: '/contrast',
    category: 'testing',
    icon: ContrastIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.palette',
    href: '/palette',
    category: 'generators',
    icon: SwatchBookIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.timestamp',
    href: '/timestamp',
    category: 'converters',
    icon: ClockIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.json-diff',
    href: '/json-diff',
    category: 'testing',
    icon: FileDiffIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.jwt',
    href: '/jwt',
    category: 'cryptography',
    icon: KeyRoundIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.cron',
    href: '/cron',
    category: 'generators',
    icon: CalendarClockIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.gradient',
    href: '/gradient',
    category: 'generators',
    icon: BlendIcon,
    showInSidebar: true,
  },
  {
    key: 'pages.privacy',
    href: '/privacy-policy',
    icon: ShieldIcon,
    showInSidebar: false,
  },
];

export const filterOptions: FilterCategory[] = ['all', 'cryptography', 'generators', 'testing', 'converters'];
