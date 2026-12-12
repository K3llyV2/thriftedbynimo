import { useEffect, useState } from 'react';

export interface Route {
  name: 'home' | 'shop' | 'product' | 'story' | 'checkout' | 'wishlist' | 'notfound';
  param?: string;
  params: URLSearchParams;
  raw: string;
}

export function parseHash(): Route {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [path, qs] = raw.split('?');
  const params = new URLSearchParams(qs || '');
  const clean = path.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') return { name: 'home', params, raw };
  if (clean === '/shop') return { name: 'shop', params, raw };
  if (clean === '/story') return { name: 'story', params, raw };
  if (clean === '/checkout') return { name: 'checkout', params, raw };
  if (clean === '/wishlist') return { name: 'wishlist', params, raw };
  const m = clean.match(/^\/product\/(.+)$/);
  if (m) return { name: 'product', param: decodeURIComponent(m[1]), params, raw };
  return { name: 'notfound', params, raw };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash());
  useEffect(() => {
    const on = () => setRoute(parseHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [route.raw]);
  return route;
}

/** Navigate to an app path like '/shop?cat=Shoes' */
export function go(to: string) {
  const target = '#' + (to.startsWith('/') ? to : '/' + to);
  if (window.location.hash === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    window.location.hash = target;
  }
}
