import React, { createContext, useContext, useEffect, useState } from 'react';
import { fetchHomePage, fetchSiteSetting } from './cms';

interface CmsContextType {
  homePage: any | null;
  siteSetting: any | null;
  loading: boolean;
  error: Error | null;
}

const CmsContext = createContext<CmsContextType>({
  homePage: null,
  siteSetting: null,
  loading: true,
  error: null,
});

export const useCms = () => useContext(CmsContext);

const HOME_PAGE_BLOCKS = [
  'hero', 'about', 'manifesto', 'values', 'disciplines', 'activities',
  'collaborations', 'exhibitions', 'founding_members', 'community',
  'gallery', 'shop', 'join',
];

/**
 * Every section falls back to hardcoded placeholder content when CMS data is
 * missing, which means a completely broken CMS renders identically to a working
 * one. This reports what is actually missing so that can't pass unnoticed.
 * Dev and preview builds only — never ships to production.
 */
const reportMissingContent = (homePage: any, siteSetting: any) => {
  if (!import.meta.env.DEV) return;

  if (!homePage) {
    console.warn(
      '[CMS] No Home Page data. Every section is showing placeholder content.\n' +
      'Check that Strapi is running, that VITE_STRAPI_URL is correct, and that the ' +
      'Public role has find permission on Home Page.'
    );
  } else {
    const missing = HOME_PAGE_BLOCKS.filter((block) => !homePage[block]);
    if (missing.length) {
      console.warn(`[CMS] Home Page blocks are empty, so these sections show placeholders: ${missing.join(', ')}`);
    }
  }

  if (!siteSetting) {
    console.warn('[CMS] No Site Settings data. Nav and footer are using static fallbacks.');
  }
};

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [homePage, setHomePage] = useState<any | null>(null);
  const [siteSetting, setSiteSetting] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    
    const loadData = async () => {
      try {
        setLoading(true);
        const [homePageResult, siteSettingResult] = await Promise.allSettled([
          fetchHomePage(),
          fetchSiteSetting(),
        ]);

        if (mounted) {
          const nextHomePage = homePageResult.status === 'fulfilled'
            ? (homePageResult.value as any).data || null
            : null;
          const nextSiteSetting = siteSettingResult.status === 'fulfilled'
            ? (siteSettingResult.value as any).data || null
            : null;

          if (homePageResult.status === 'fulfilled') {
            setHomePage(nextHomePage);
          } else {
            console.error('Failed to load Home Page CMS data:', homePageResult.reason);
          }

          if (siteSettingResult.status === 'fulfilled') {
            setSiteSetting(nextSiteSetting);
          } else {
            console.warn('Site Settings CMS data unavailable; using static nav/footer fallbacks.', siteSettingResult.reason);
          }

          reportMissingContent(nextHomePage, nextSiteSetting);

          setError(homePageResult.status === 'rejected'
            ? homePageResult.reason instanceof Error ? homePageResult.reason : new Error('Failed to load Home Page CMS data')
            : null);
        }
      } catch (err) {
        console.error('Failed to load CMS data:', err);
        if (mounted) {
          // If we fail to fetch, we might want to fallback to static data
          // But for now, just set error
          setError(err instanceof Error ? err : new Error('Unknown error'));
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <CmsContext.Provider value={{ homePage, siteSetting, loading, error }}>
      {children}
    </CmsContext.Provider>
  );
};
