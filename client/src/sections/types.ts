/**
 * JCP Design System — Section Types
 * Source of truth: SECTION_AUDIT.md (Figma file xpffRxSt7A07MhcYkngBMb)
 * All prop interfaces mirror the Figma component sets exactly.
 */
import type { ReactNode } from "react";

// ─── Shared primitives ────────────────────────────────────────────────────────
export interface CtaButton {
  label: string;
  href?: string;
  type?: "primary" | "secondary";
  onClick?: () => void;
}

// ─── Section 1 — RichIconSection ─────────────────────────────────────────────
export interface RichIconSectionProps {
  type?: "stacked";
  device?: "desktop" | "mobile";
  columnsPerRow?: 2 | 3;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  showHeader?: boolean;
  showSelector?: boolean;
  onDarkBg?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  heroGraphic?: ReactNode;
  hideCards?: boolean;
  tabs?: { id: string; label: string }[];
  activeTab?: string;
  cards: {
    icon: ReactNode;
    illustration?: ReactNode;
    label?: string;
    subtitle?: string;
    paragraph?: string;
    body?: string;
    ctaLabel?: string;
    expanded?: boolean;
  }[];
}

// ─── Section 2 — SelectorTab ─────────────────────────────────────────────────
export interface SelectorTabProps {
  types?: "default" | "only-text" | "only-icon";
  device?: "web" | "mobile";
  onDarkBg?: boolean;
  tabs: {
    id: string;
    label: string;
    icon?: ReactNode;
    selected?: boolean;
  }[];
  activeTabId: string;
  onTabChange: (id: string) => void;
}

// ─── Section 3 — FullWidthText ───────────────────────────────────────────────
export interface FullWidthTextProps {
  alignment?: "center" | "left";
  device?: "desktop" | "mobile";
  onDarkBg?: boolean;
  showLabel?: boolean;
  showSubtext?: boolean;
  showButtons?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
}

// ─── Section 4 — FullWidthMedia ──────────────────────────────────────────────
export interface FullWidthMediaProps {
  type?: "feature" | "text" | "cards";
  device?: "desktop" | "mobile";
  showHeader?: boolean;
  showFeatures?: boolean;
  showBannerSupportText?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  image?: string;
  imageNode?: ReactNode;
  description?: string;
  features?: { title: string; subtext: string }[];
  cards?: { image?: string; heading: string; body: string }[];
}

// ─── Section 5 — Quote ───────────────────────────────────────────────────────
export interface QuoteProps {
  device?: "desktop" | "mobile";
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  showSubtext?: boolean;
  showPersonnel?: boolean;
  showImage?: boolean;
  showDesignation?: boolean;
  quote: string;
  subtext?: string;
  personName?: string;
  designation?: string;
  avatarSrc?: string;
}

// ─── Section 6 — FiftyFifty ──────────────────────────────────────────────────
export interface FiftyFiftyProps {
  imagePosition?: "left" | "right";
  breakpoint?: "desktop" | "mobile";
  device?: "desktop" | "mobile";
  showHeader?: boolean;
  showSectionTitle?: boolean;
  showSelectorTab?: boolean;
  showPointer?: boolean;
  showInlineButton?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  image?: string;
  imageNode?: ReactNode;
  tabs?: { id: string; label: string }[];
  activeTabId?: string;
  pointers?: { title: string; subtext?: string }[];
  inlineCta?: CtaButton;
}

// ─── Section 7 — IndexFiftyFifty ─────────────────────────────────────────────
export interface IndexFiftyFiftyProps {
  device?: "desktop" | "mobile";
  type?: "stack" | "wrap";
  showHeader?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  sections: {
    id: string;
    indexLabel: string;
    image: string;
    sectionTitle: string;
    pointers?: { title: string; subtext?: string }[];
    cta?: CtaButton;
  }[];
  activeSectionId?: string;
}

// ─── Section 8 — Banner ──────────────────────────────────────────────────────
export interface BannerProps {
  imagePosition?: "right" | "bottom" | "none";
  textAlign?: "left" | "center";
  device?: "desktop" | "mobile";
  bgColor?: string;
  showImage?: boolean;
  showPrimaryCta?: boolean;
  showSecondaryCta?: boolean;
  title?: string;
  heading?: string;
  body?: string;
  subtext?: string;
  type?: string;
  variant?: string;
  imageSrc?: string;
  cta?: CtaButton;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
}

// ─── Section 9 — IconBanners ─────────────────────────────────────────────────
export interface IconBannersProps {
  property?: "with-icons" | "only-content" | "with-pointers";
  device?: "desktop" | "mobile";
  showHeader?: boolean;
  showLabelAndButton?: boolean;
  showInlineLabel?: boolean;
  showInlineButton?: boolean;
  showSlider?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  cards: {
    image?: string;
    icon?: ReactNode;
    heading: string;
    body: string;
    pointers?: { label: string }[];
  }[];
}

// ─── Section 10 — Accordion ──────────────────────────────────────────────────
export interface AccordionProps {
  device?: "desktop" | "mobile";
  imagePosition?: "left" | "none";
  showHeader?: boolean;
  showSubsectionTitle?: boolean;
  showButton?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  image?: { src: string; alt: string };
  subsectionTitle?: string;
  items: {
    title: string;
    body: string;
    defaultExpanded?: boolean;
  }[];
  buttonCta?: CtaButton;
}

// ─── Section 11 — FeatureSplitSection ────────────────────────────────────────
export interface FeatureSplitSectionProps {
  device?: "desktop" | "mobile";
  imagePosition?: "left" | "none";
  onDarkBg?: boolean;
  showHeader?: boolean;
  showSubsectionTitle?: boolean;
  showButton?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title?: string;
  heading?: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  image?: { src: string; alt: string };
  subsectionTitle?: string;
  features: {
    stepLabel?: string;
    title?: string;
    subtitle?: string;
    body?: string;
    description?: string;
    pointers?: { text: string }[];
    defaultActive?: boolean;
  }[];
  buttonCta?: CtaButton;
}

// ─── Section 12 — Hero ───────────────────────────────────────────────────────
export interface HeroProps {
  breakpoint?: "desktop" | "mobile";
  imagePosition?: "left" | "right";
  titleSize?: "heading-s" | "heading-m";
  showLabel?: boolean;
  showSubtext?: boolean;
  showButton?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title?: string;
  heading?: string;
  subtext?: string;
  subheading?: string;
  accentText?: string;
  trustBadges?: string[];
  imageUrl?: string;
  image?: { src: string; alt: string };
  primaryCta?: CtaButton;
  cta?: CtaButton;
  secondaryCta?: CtaButton;
  background?: string;
}

// ─── Section 13 — Bento ──────────────────────────────────────────────────────
export interface BentoProps {
  device?: "desktop" | "mobile";
  grid?: "assymetric-horizontal" | "assymetric-vertical" | "symmetric";
  showHeader?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  cards: {
    imageSize?: "wide" | "square" | "small" | "portrait";
    image?: string;
    subtitle: string;
    body: string;
    cta?: CtaButton;
  }[];
}

// ─── Section 14 — ProductCards ───────────────────────────────────────────────
export interface ProductCardsProps {
  breakpoint?: "desktop" | "mobile";
  type?: "stacked" | "wrap";
  grid?: "2-grid" | "3-grid";
  showHeader?: boolean;
  showSelectorTab?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  tabs?: { label: string; active?: boolean }[];
  cards: {
    image?: string;
    title: string;
    body: string;
    subtext2?: string;
    pointers?: { text: string }[];
    cta?: CtaButton;
    showImage?: boolean;
  }[];
}

// ─── Section 15 — Metrics ────────────────────────────────────────────────────
export interface MetricsProps {
  device?: "desktop" | "mobile";
  type?: "full-bleed" | "partial" | "partial-banner";
  heading?: string;
  subheading?: string;
  showHeader?: boolean;
  showSupportLabel?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title?: string;
  subtext?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  supportLabel?: string;
  backgroundImage?: string;
  metrics: {
    value: string;
    bodyCopy: string;
    showProfit?: boolean;
    showLoss?: boolean;
  }[];
}

// ─── Section 16 — Footer ─────────────────────────────────────────────────────
export type FooterLinkGroup = {
  heading?: string;
  title?: string;
  links: { label: string; href: string; external?: boolean }[];
};

export interface FooterProps {
  device?: "desktop" | "mobile";
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  logo?: { src: string; alt: string } | ReactNode;
  logoNode?: ReactNode;
  tagline?: string;
  columns?: {
    heading?: string;
    title?: string;
    links: { label: string; href: string }[];
  }[];
  linkGroups?: FooterLinkGroup[];
  socialLinks?: { icon?: ReactNode; href: string; label: string }[];
  legalLinks?: { label: string; href: string }[];
  copyrightText?: string;
  copyright?: string;
  bottomLinks?: { label: string; href: string }[];
}

// ─── Section 17 — Navigation ─────────────────────────────────────────────────
export type NavItem = {
  label: string;
  module?: string;
  href?: string;
  comingSoon?: boolean;
  description?: string;
  icon?: ReactNode;
  children?: NavItem[];
  renderPanel?: (options: {
    mobile: boolean;
    onNavigate: () => void;
  }) => ReactNode;
};

export interface NavigationProps {
  device?: "desktop" | "mobile";
  activeModule?:
    | "platform"
    | "solutions"
    | "resources"
    | "developers"
    | "edition"
    | null;
  activeDomain?: string | null;
  logo?: { src: string; alt: string } | ReactNode;
  darkLogo?: ReactNode;
  navItems?: NavItem[];
  items?: NavItem[];
  sticky?: boolean;
  transparentHero?: boolean;
  cta?: CtaButton;
  menuCategories?: { label: string; domain: string }[];
  menuItems?: {
    icon?: string;
    title: string;
    subtitle: string;
    href: string;
    domain: string;
  }[];
  ctaSlot?: ReactNode;
}

// ─── Section 18 — CaseStudyAndSuccessStories ─────────────────────────────────
export interface CaseStudyCardItem {
  editorial?: boolean; // A product example, not an attributed customer quotation.
  label?: string;
  logo?: string; // CDN URL for brand logo (white/transparent version for dark bg)
  logoColor?: string; // CDN URL for brand logo (color version for light bg)
  logoHeight?: number; // height in px for the logo image
  company?: string;
  industry?: string;
  quote: string;
  metrics: { value: string; label: string; type?: "profit" | "loss" }[];
}

// CaseStudyProps alias
export type CaseStudyProps = CaseStudyAndSuccessStoriesProps;

export interface CaseStudyAndSuccessStoriesProps {
  device?: "desktop" | "mobile";
  cardType?: "case-study" | "customer-stories";
  showHeader?: boolean;
  showTopPadding?: boolean;
  showBottomPadding?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryButtonLabel?: string;
  secondaryButtonLabel?: string;
  cards: CaseStudyCardItem[];
}

// ─── Section 19 — Comparison ─────────────────────────────────────────────────
export interface ComparisonProps {
  breakpoint?: "desktop" | "mobile";
  columnCount?: 2 | 3 | 4;
  showLabel?: boolean;
  showSubtext?: boolean;
  showButtons?: boolean;
  label?: string;
  title: string;
  subtext?: string;
  primaryButtonLabel?: string;
  secondaryButtonLabel?: string;
  featureGroups: {
    title: string;
    subtext?: string;
    features: string[];
  }[];
  columns: {
    name: string;
    values: boolean[];
  }[];
  highlightColumn?: number;
}

// ─── Section 20 — FAQ ────────────────────────────────────────────────────────
export interface FAQProps {
  device?: "desktop" | "mobile";
  showSubtext?: boolean;
  title: string;
  subtext?: string;
  items: {
    question: string;
    answer: string;
    defaultOpen?: boolean;
  }[];
}

// ─── Section 21 — ContactUs ──────────────────────────────────────────────────
export interface ContactUsProps {
  type?: "trusted" | "guided" | "thankyou";
  device?: "desktop" | "mobile";
  image?: string;
  partnerLogos?: string[];
  overlayTitle?: string;
  overlayBody?: string;
  overlayCtaLabel?: string;
  overlayCtaHref?: string;
  formTitle: string;
  categoryOptions: string[];
  submitLabel?: string;
  thankYouTitle?: string;
  thankYouBody?: string;
  exploreLabel?: string;
  exploreHref?: string;
}
