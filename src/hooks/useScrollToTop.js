import { useEffect } from 'react';
import { useLocation } from 'react-router';
// Scroll to top on route change. In-page section scrolling is done
// with scrollIntoView buttons (HashRouter owns the URL hash).
export default function useScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
}
