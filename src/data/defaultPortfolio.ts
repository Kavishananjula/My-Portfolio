import type { PortfolioData } from '../types/portfolio';
import snapshot from './portfolio.snapshot.json';

export const DEFAULT_PORTFOLIO: PortfolioData = snapshot as unknown as PortfolioData;
