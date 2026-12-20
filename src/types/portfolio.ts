export type ProjectCategory = 'web' | 'mobile' | 'wordpress' | 'software';

export interface PortfolioTech {
  name: string;
  dotColor: string;
  pillBg: string;
}

export interface MyProjectRecord {
  id: string;
  category: ProjectCategory;
  badgeLabel: string;
  title: string;
  shortTitle?: string;
  titleAccentPrefix?: string;
  subtitle: string;
  shortSubtitle?: string;
  desc: string;
  desc2?: string;
  features: string[];
  techs: PortfolioTech[];
  heroHeadline: string;
  heroSubheadline: string;
  miniAccentTitle: string;
  bannerImg: string;
  scenicImg: string;
  liveDesktopImg?: string;
  liveTallImg?: string;
  liveMobileImg?: string;
  liveUrl: string;
  codeUrl: string;
  appIconKey?: string;
  accentGradient?: string;
  accentText?: string;
  mobileTags?: string[];
  mobilePopularTitle?: string;
  mobileTrackTitle?: string;
  mobileStatusText?: string;
  framework?: string;
}

export interface LatestFeaturedProject {
  badgeLabel: string;
  title: string;
  description1: string;
  description2: string;
  liveUrl: string;
  laptopPreviewImage: string;
  techBadges: { name: string; label: string }[];
  featurePills: string[];
}

/** One mobile app project slide — shows 3 full phone screens */
export interface MobileAppSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techLabels: string[];
  link: string;
  iconKey: string;
  iconColor: string;
  screen1: string;
  screen2: string;
  screen3: string;
}

export interface LatestProjectsSection {
  sectionSubtitle: string;
  featured: LatestFeaturedProject;
  showcase: {
    heading: string;
    subheading: string;
    mobileSlides: MobileAppSlide[];
  };
}

export interface HeroContent {
  name: string;
  roles: string[];
  photoUrl: string;
}

export interface PortfolioData {
  hero: HeroContent;
  myProjects: MyProjectRecord[];
  latestProjects: LatestProjectsSection;
}