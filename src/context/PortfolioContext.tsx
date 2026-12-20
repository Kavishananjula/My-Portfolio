import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { PortfolioData } from '../types/portfolio';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import { fetchPortfolio } from '../lib/portfolioApi';

type PortfolioContextValue = {
  data: PortfolioData;
  loading: boolean;
  refresh: () => Promise<void>;
  setData: (next: PortfolioData) => void;
};

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(DEFAULT_PORTFOLIO);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const next = await fetchPortfolio();
      setData(next);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({
      data,
      loading,
      refresh,
      setData,
    }),
    [data, loading, refresh]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
}