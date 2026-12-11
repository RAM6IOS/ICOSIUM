import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';

export type PageRoute =
  | 'home'
  | 'about'
  | 'languages'
  | 'it-courses'
  | 'academic-support'
  | 'training'
  | 'catalog'
  | 'registration'
  | 'contact';

export interface RouteParams {
  category?: string;
  program?: string;
}

interface RouterContextValue {
  route: PageRoute;
  params: RouteParams;
  navigate: (to: PageRoute, params?: RouteParams) => void;
}

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  languages: '/languages',
  'it-courses': '/it-courses',
  'academic-support': '/academic-support',
  training: '/training',
  catalog: '/catalog',
  registration: '/registration',
  contact: '/contact',
};

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'ICOSIUM School — الرئيسية | Accueil',
  about: 'ICOSIUM School — من نحن | À propos',
  languages: 'ICOSIUM School — تعليم اللغات | Apprentissage des langues',
  'it-courses': 'ICOSIUM School — الإعلام الآلي | Informatique',
  'academic-support': 'ICOSIUM School — دروس الدعم | Cours de soutien scolaire',
  training: 'ICOSIUM School — الدورات التكوينية | Formations',
  catalog: 'ICOSIUM School — دليل الدورات | Catalogue des cours',
  registration: 'ICOSIUM School — التسجيل والاستفسارات | Inscriptions',
  contact: 'ICOSIUM School — اتصل بنا | Contact',
};

function parseLocation(): {route: PageRoute; params: RouteParams} {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const search = new URLSearchParams(window.location.search);
  const params: RouteParams = {};
  const category = search.get('category');
  const program = search.get('program');
  if (category) params.category = category;
  if (program) params.program = program;

  const entry = (Object.entries(ROUTE_PATHS) as [PageRoute, string][]).find(
    ([, routePath]) => routePath === path,
  );
  return {route: entry ? entry[0] : 'home', params};
}

const RouterContext = createContext<RouterContextValue | undefined>(undefined);

export function RouterProvider({children}: {children: React.ReactNode}) {
  const [state, setState] = useState<{route: PageRoute; params: RouteParams}>(parseLocation);

  const navigate = useCallback((to: PageRoute, params: RouteParams = {}) => {
    const basePath = ROUTE_PATHS[to];
    const search = new URLSearchParams();
    if (params.category) search.set('category', params.category);
    if (params.program) search.set('program', params.program);
    const qs = search.toString();
    const url = qs ? `${basePath}?${qs}` : basePath;

    try {
      window.history.pushState({route: to, params}, '', url);
    } catch {
      // Fallback if pushState is restricted
    }
    setState({route: to, params});
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[state.route];
  }, [state.route]);

  useEffect(() => {
    const onPopState = () => {
      setState(parseLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <RouterContext.Provider value={{route: state.route, params: state.params, navigate}}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within RouterProvider');
  }
  return ctx;
}
