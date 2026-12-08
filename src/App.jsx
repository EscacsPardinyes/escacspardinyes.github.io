import { BrowserRouter, Routes, Route, useLocation, useNavigate, createRoutesFromElements, matchRoutes } from 'react-router-dom';
import { Suspense, useEffect } from 'react';
import { lazyPage } from './utils/lazyPage';
import { loadNews } from './data/newsByLang';
import { getLangFromPath } from './utils/i18nRouting';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import { LanguageProvider } from './context/LanguageContext';
import { circuitConfig } from './data/circuitConfig';


// Lazy load pages
const Home = lazyPage(() => import('./pages/Home'));
const About = lazyPage(() => import('./pages/About'));
const School = lazyPage(() => import('./pages/School'));
const AdultClasses = lazyPage(() => import('./pages/AdultClasses'));
const WhereToPlay = lazyPage(() => import('./pages/WhereToPlay'));
const SchoolsProgram = lazyPage(() => import('./pages/SchoolsProgram'));
const MasterclassList = lazyPage(() => import('./pages/MasterclassList'));
const MasterclassPage = lazyPage(() => import('./pages/MasterclassPage'));
const Feature = lazyPage(() => import('./pages/Feature'));
const Federat = lazyPage(() => import('./pages/Federat'));
const Contact = lazyPage(() => import('./pages/Contact'));
const Privacy = lazyPage(() => import('./pages/Privacy'));
const Patrocini = lazyPage(() => import('./pages/Patrocini'));
const CircuitPage = lazyPage(() => import('./pages/CircuitPage'));
const CircuitInfo = lazyPage(() => import('./pages/CircuitInfo'));
const Cookies = lazyPage(() => import('./pages/Cookies'));
const EloCalculator = lazyPage(() => import('./pages/EloCalculator'));
const TorneigAlcarras = lazyPage(() => import('./pages/TorneigAlcarras'));
const TorneigAlcarras2 = lazyPage(() => import('./pages/TorneigAlcarras2'));
const TorneigNadal2025 = lazyPage(() => import('./pages/TorneigNadal2025'));
const TorneigGMMI = lazyPage(() => import('./pages/TorneigGMMI'));
const TorneigGMMIAugost = lazyPage(() => import('./pages/TorneigGMMIAugost'));
const TorneigFestaMajor = lazyPage(() => import('./pages/TorneigFestaMajor'));
const TorneigBordeta = lazyPage(() => import('./pages/TorneigBordeta'));
const TornejosList = lazyPage(() => import('./pages/TornejosList'));
const TorneigCAFIV = lazyPage(() => import('./pages/TorneigCAFIV'));
const HistorialFestaMajor = lazyPage(() => import('./pages/HistorialFestaMajor'));
const Unsubscribe = lazyPage(() => import('./pages/Unsubscribe'));

const SimultaniesArami = lazyPage(() => import('./pages/SimultaniesArami'));
const SimultaniesList = lazyPage(() => import('./pages/SimultaniesList'));
const TancatsList = lazyPage(() => import('./pages/TancatsList'));
const EventPage = lazyPage(() => import('./pages/EventPage'));
const NewsList = lazyPage(() => import('./pages/NewsList'));
const NewsDetail = lazyPage(() => import('./pages/NewsDetail'));
const NotFound = lazyPage(() => import('./pages/NotFound'));

// Loading component
const PageLoader = () => (
  <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: '70vh', background: 'transparent' }}>
    <div className="spinner-grow text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
      <span className="sr-only">Carregant...</span>
    </div>
    <div className="text-primary font-weight-bold animate-pulse" style={{ letterSpacing: '2px', textTransform: 'uppercase' }}>
      Club Escacs Pardinyes
    </div>
  </div>
);

// Redirect legacy .html paths
function LegacyRedirect() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname.endsWith('.html')) {
      const cleanPath = location.pathname.replace('.html', '');
      navigate(cleanPath, { replace: true });
    }
  }, [location, navigate]);

  return null;
}

// Same pages for every language: Catalan at "/", Spanish at "/es", English at "/en"
// (see src/utils/i18nRouting.js). Changing a path here changes it in all three languages.
function pageRoutes() {
  return (
    <>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="school" element={<School />} />
            <Route path="classes-escacs-adults-lleida" element={<AdultClasses />} />
            <Route path="on-jugar-escacs-lleida" element={<WhereToPlay />} />
            <Route path="extraescolars-escacs-escoles" element={<SchoolsProgram />} />
            <Route path="masterclass" element={<MasterclassList />} />
            <Route path="masterclass/india-de-rey" element={<MasterclassPage id="india-de-rey" />} />
            <Route path="masterclass/tactica-cruz" element={<MasterclassPage id="tactica-cruz" />} />
            <Route path="feature" element={<Feature />} />
            <Route path="federat" element={<Federat />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="patrocini" element={<Patrocini />} />
            {Object.keys(circuitConfig).map(id => <Route key={id} path={id} element={<CircuitPage id={id} />} />)}
            <Route path="cookies" element={<Cookies />} />
            <Route path="elo-calculator" element={<EloCalculator />} />
            <Route path="sant-jordi2025" element={<EventPage id="sant-jordi" />} />
            <Route path="TorneigAlcarras" element={<TorneigAlcarras />} />
            <Route path="torneig-alcarras-2" element={<TorneigAlcarras2 />} />
            <Route path="torneig-nadal-2025" element={<TorneigNadal2025 />} />
            <Route path="tancats-setmana-santa-2026" element={<TorneigGMMI />} />
            <Route path="tancats-setmana-santa-2027" element={<TorneigGMMIAugost />} />
            <Route path="torneig-festa-major" element={<TorneigFestaMajor />} />
            <Route path="torneig-bordeta" element={<TorneigBordeta />} />
            <Route path="tornejos" element={<TornejosList />} />
            <Route path="circuit-2027" element={<CircuitInfo />} />
            <Route path="torneig-biblioteca-cafiv" element={<TorneigCAFIV />} />
            <Route path="torneig-festa-major/historial" element={<HistorialFestaMajor />} />
            <Route path="baixa" element={<Unsubscribe />} />

            <Route path="simultanies-ivette" element={<EventPage id="ivette" />} />
            <Route path="simultanies-arami2026" element={<SimultaniesArami />} />
            <Route path="simultanies" element={<SimultaniesList />} />
            <Route path="tancats" element={<TancatsList />} />
            <Route path="noticies" element={<NewsList />} />
            <Route path="noticies/:id" element={<NewsDetail />} />
            <Route path="*" element={<NotFound />} />
    </>
  );
}

const routeTree = (
  <>
    <Route path="/" element={<Layout />}>{pageRoutes()}</Route>
    <Route path="/es" element={<Layout />}>{pageRoutes()}</Route>
    <Route path="/en" element={<Layout />}>{pageRoutes()}</Route>
    <Route path="/fr" element={<Layout />}>{pageRoutes()}</Route>
  </>
);

// Downloads the code (and news) of the page at this URL, before the first render (main.jsx)
// eslint-disable-next-line react-refresh/only-export-components
export function preloadRoute(pathname) {
  const matches = matchRoutes(createRoutesFromElements(routeTree), pathname) || [];
  const tasks = matches.map(({ route }) => route.element?.type?.preload?.());
  if (pathname.includes('/noticies')) tasks.push(loadNews(getLangFromPath(pathname)));
  return Promise.all(tasks);
}

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ScrollToTop />
        <LegacyRedirect />
        <Suspense fallback={<PageLoader />}>
          <Routes>{routeTree}</Routes>
        </Suspense>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
