import type { ReactNode } from 'react';

// ─── Shared ───────────────────────────────────────────────────────────────────
export interface CtaButton {
  label: string;
  href?: string;
  type?: 'primary' | 'secondary';
  onClick?: () => void;
}

export interface IconCard {
  icon: ReactNode;
  title: string;
  body: string;
}

// ─── 1. RichIconSection ───────────────────────────────────────────────────────
export interface RichIconSectionProps {
  label?: string;
  heading: string;
  subheading?: string;
  cards: IconCard[];
  background?: 'white' | 'soft';
  columns?: 2 | 3 | 4;
  cta?: CtaButton;
}

// ─── 2. SelectorTab ──────────────────────────────────────────────────────────
export interface SelectorTabItem {
  id: string;
  label: string;
  heading: string;
  body: string;
  image?: string;
  imageAlt?: string;
  pointers?: string[];
}

export interface SelectorTabProps {
  label?: string;
  heading: string;
  subheading?: string;
  tabs: SelectorTabItem[];
  background?: 'white' | 'soft';
  cta?: CtaButton;
}

// ─── 3. FullWidthText ─────────────────────────────────────────────────────────
export interface FullWidthTextProps {
  label?: string;
  heading: string;
  subheading?: string;
  body?: string;
  background?: 'white' | 'soft' | 'dark' | 'primary';
  align?: 'left' | 'center';
  cta?: CtaButton;
  secondaryCta?: CtaButton;
}

// ─── 4. FullWidthMedia ────────────────────────────────────────────────────────
export interface FullWidthMediaProps {
  label?: string;
  heading?: string;
  subheading?: string;
  imageUrl: string;
  imageAlt?: string;
  ratio?: '16:5' | '16:9' | '3:2';
  caption?: string;
  background?: 'white' | 'soft';
}

// ─── 5. Quote ─────────────────────────────────────────────────────────────────
export interface QuoteProps {
  quote: string;
  authorName: string;
  authorTitle: string;
  authorCompany?: string;
  authorAvatar?: string;
  companyLogo?: string;
  background?: 'white' | 'soft' | 'primary';
}

// ─── 6. FiftyFifty ───────────────────────────────────────────────────────────
export interface FiftyFiftyProps {
  label?: string;
  heading: string;
  subheading?: string;
  body?: string;
  imageUrl: string;
  imageAlt?: string;
  imagePosition?: 'left' | 'right';
  imageRatio?: '5:4' | '3:2' | '1:1';
  pointers?: string[];
  cta?: CtaButton;
  secondaryCta?: CtaButton;
  background?: 'white' | 'soft';
}

// ─── 7. IndexFiftyFifty ──────────────────────────────────────────────────────
export interface IndexFiftyFiftyItem {
  index: string | number;
  heading: string;
  body: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface IndexFiftyFiftyProps {
  label?: string;
  heading: string;
  subheading?: string;
  items: IndexFiftyFiftyItem[];
  background?: 'white' | 'soft';
  cta?: CtaButton;
}

// ─── 8. Banner ────────────────────────────────────────────────────────────────
export type BannerVariant = 'purple' | 'teal' | 'dark' | 'image';

export interface BannerProps {
  variant?: BannerVariant;
  label?: string;
  heading: string;
  subheading?: string;
  cta?: CtaButton;
  secondaryCta?: CtaButton;
  backgroundImage?: string;
}

// ─── 9. IconBanners ──────────────────────────────────────────────────────────
export interface IconBannerItem {
  icon: ReactNode;
  title: string;
  body: string;
  cta?: CtaButton;
}

export interface IconBannersProps {
  label?: string;
  heading: string;
  subheading?: string;
  items: IconBannerItem[];
  background?: 'white' | 'soft';
  layout?: 'horizontal' | 'vertical';
}

// ─── 10. Accordion ───────────────────────────────────────────────────────────
export interface AccordionItem {
  question: string;
  answer: string;
}

export interface AccordionProps {
  label?: string;
  heading: string;
  subheading?: string;
  items: AccordionItem[];
  background?: 'white' | 'soft';
  defaultOpen?: number;
}

// ─── 11. FeatureSplitSection ─────────────────────────────────────────────────
export interface FeatureSplitItem {
  icon?: ReactNode;
  title: string;
  body: string;
}

export interface FeatureSplitSectionProps {
  label?: string;
  heading: string;
  subheading?: string;
  imageUrl?: string;
  imageAlt?: string;
  imagePosition?: 'left' | 'right';
  features: FeatureSplitItem[];
  cta?: CtaButton;
  background?: 'white' | 'soft';
}

// ─── 12. Hero ─────────────────────────────────────────────────────────────────
export interface HeroProps {
  label?: string;
  heading: string;
  accentText?: string;
  subheading?: string;
  cta?: CtaButton;
  secondaryCta?: CtaButton;
  imageUrl?: string;
  imageAlt?: string;
  imagePosition?: 'right' | 'below' | 'background';
  trustBadges?: string[];
  background?: 'white' | 'gradient' | 'dark';
}

// ─── 13. Bento ────────────────────────────────────────────────────────────────
export interface BentoCard {
  size?: 'small' | 'medium' | 'large' | 'wide' | 'tall';
  icon?: ReactNode;
  label?: string;
  heading: string;
  body?: string;
  imageUrl?: string;
  imageAlt?: string;
  background?: 'white' | 'soft' | 'primary' | 'dark';
  cta?: CtaButton;
}

export interface BentoProps {
  label?: string;
  heading: string;
  subheading?: string;
  cards: BentoCard[];
  background?: 'white' | 'soft';
}

// ─── 14. ProductCards ────────────────────────────────────────────────────────
export interface ProductCard {
  icon?: ReactNode;
  label?: string;
  name: string;
  description: string;
  features?: string[];
  price?: string;
  priceUnit?: string;
  cta?: CtaButton;
  highlighted?: boolean;
}

export interface ProductCardsProps {
  label?: string;
  heading: string;
  subheading?: string;
  cards: ProductCard[];
  background?: 'white' | 'soft';
}

// ─── 15. Metrics ─────────────────────────────────────────────────────────────
export interface MetricItem {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
}

export interface MetricsProps {
  label?: string;
  heading?: string;
  subheading?: string;
  metrics: MetricItem[];
  background?: 'white' | 'soft' | 'dark' | 'primary';
  columns?: 2 | 3 | 4;
}

// ─── 16. Footer ──────────────────────────────────────────────────────────────
export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterProps {
  logo?: ReactNode;
  tagline?: string;
  linkGroups: FooterLinkGroup[];
  socialLinks?: { icon: ReactNode; href: string; label: string }[];
  legalLinks?: { label: string; href: string }[];
  copyright?: string;
}

// ─── 17. Navigation ──────────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string; description?: string; icon?: ReactNode }[];
}

export interface NavigationProps {
  logo: ReactNode;
  items: NavItem[];
  cta?: CtaButton;
  secondaryCta?: CtaButton;
  ctaSlot?: ReactNode;
  sticky?: boolean;
}

// ─── 18. CaseStudyAndSuccessStories ──────────────────────────────────────────
export interface CaseStudyCard {
  logo?: string;
  logoAlt?: string;
  company: string;
  industry?: string;
  quote?: string;
  metrics?: { value: string; label: string }[];
  imageUrl?: string;
  cta?: CtaButton;
}

export interface CaseStudyProps {
  label?: string;
  heading: string;
  subheading?: string;
  cards: CaseStudyCard[];
  background?: 'white' | 'soft';
  cta?: CtaButton;
}

// ─── 19. Comparison ──────────────────────────────────────────────────────────
export interface ComparisonRow {
  feature: string;
  values: (boolean | string)[];
}

export interface ComparisonProps {
  label?: string;
  heading: string;
  subheading?: string;
  columns: string[];
  rows: ComparisonRow[];
  highlightColumn?: number;
  background?: 'white' | 'soft';
}

// ─── 20. FAQ ──────────────────────────────────────────────────────────────────
export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface FaqProps {
  label?: string;
  heading: string;
  subheading?: string;
  items: FaqItem[];
  showCategories?: boolean;
  background?: 'white' | 'soft';
  cta?: CtaButton;
}

// ─── 21. ContactUs ───────────────────────────────────────────────────────────
export interface ContactField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  placeholder?: string;
  required?: boolean;
  options?: string[];
}

export interface ContactUsProps {
  label?: string;
  heading: string;
  subheading?: string;
  fields: ContactField[];
  submitLabel?: string;
  onSubmit?: (data: Record<string, string>) => void | Promise<void>;
  infoItems?: { icon: ReactNode; label: string; value: string }[];
  imageUrl?: string;
  background?: 'white' | 'soft';
}
