import type { MobileAppSlide, PortfolioData } from '../types/portfolio';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';

const STORAGE_KEY = 'portfolio-cms-data';
const API_BASE = `${import.meta.env.BASE_URL}api`.replace(/\/{2,}/g, '/').replace(':/', '://');

function migrateMobileSlides(showcase: Record<string, unknown> | undefined): MobileAppSlide[] {
  const defaults = DEFAULT_PORTFOLIO.latestProjects.showcase.mobileSlides;
  if (!showcase) return defaults;

  const slides = showcase.mobileSlides as MobileAppSlide[] | undefined;
  if (slides?.length) return slides;

  // Legacy: centerPhones → one slide with 3 screens
  const phones = showcase.centerPhones as
    | { id: string; title: string; subtitle: string; mockupImage: string }[]
    | undefined;
  if (phones?.length) {
    return [
      {
        id: 'migrated-slide-1',
        title: phones[0]?.title ?? 'Mobile App',
        subtitle: phones[0]?.subtitle ?? '',
        description: '',
        techLabels: [],
        link: '#contact',
        iconKey: 'smartphone',
        iconColor: '#059669',
        screen1: phones[0]?.mockupImage ?? '',
        screen2: phones[1]?.mockupImage ?? phones[0]?.mockupImage ?? '',
        screen3: phones[2]?.mockupImage ?? phones[0]?.mockupImage ?? '',
      },
      ...defaults.slice(1),
    ];
  }

  return defaults;
}

function mergeWithDefaults(data: Partial<PortfolioData> | null): PortfolioData {
  if (!data) return structuredClone(DEFAULT_PORTFOLIO);
  const showcaseIn = data.latestProjects?.showcase as Record<string, unknown> | undefined;
  return {
    hero: { ...DEFAULT_PORTFOLIO.hero, ...data.hero },
    myProjects: data.myProjects?.length ? data.myProjects : DEFAULT_PORTFOLIO.myProjects,
    latestProjects: {
      ...DEFAULT_PORTFOLIO.latestProjects,
      ...data.latestProjects,
      featured: { ...DEFAULT_PORTFOLIO.latestProjects.featured, ...data.latestProjects?.featured },
      showcase: {
        heading:
          (showcaseIn?.heading as string) ?? DEFAULT_PORTFOLIO.latestProjects.showcase.heading,
        subheading:
          (showcaseIn?.subheading as string) ?? DEFAULT_PORTFOLIO.latestProjects.showcase.subheading,
        mobileSlides: migrateMobileSlides(showcaseIn),
      },
    },
  };
}

export async function fetchPortfolio(): Promise<PortfolioData> {
  try {
    const res = await fetch(`${API_BASE}/portfolio.php`, { cache: 'no-store' });
    if (res.ok) {
      const json = (await res.json()) as PortfolioData;
      const merged = mergeWithDefaults(json);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      return merged;
    }
  } catch {
    /* fallback below */
  }

  const cached = localStorage.getItem(STORAGE_KEY);
  if (cached) {
    try {
      return mergeWithDefaults(JSON.parse(cached) as PortfolioData);
    } catch {
      /* ignore */
    }
  }

  return structuredClone(DEFAULT_PORTFOLIO);
}

export async function savePortfolio(password: string, data: PortfolioData): Promise<void> {
  const res = await fetch(`${API_BASE}/portfolio.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password, data }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || 'Save failed');
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function uploadPortfolioImage(password: string, file: File): Promise<string> {
  const form = new FormData();
  form.append('password', password);
  form.append('image', file);
  const res = await fetch(`${API_BASE}/upload.php`, { method: 'POST', body: form });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || 'Upload failed');
  }
  const json = (await res.json()) as { url: string };
  return json.url;
}

export function savePortfolioLocal(data: PortfolioData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}