import './App.css';
import CreatorPortfolioPage from './pages/CreatorPortfolioPage';
import HomePage from './pages/HomePage';
import SalonLandingPage from './pages/SalonLandingPage';
import StartupWaitlistPage from './pages/StartupWaitlistPage';

const routes = {
  '/creator-portfolio': CreatorPortfolioPage,
  '/salon-landing-page': SalonLandingPage,
  '/startup-waitlist': StartupWaitlistPage,
};

function getRoutePath() {
  const redirectPath = new URLSearchParams(window.location.search).get('redirect');

  if (redirectPath) {
    window.history.replaceState(null, '', redirectPath === '/' ? './' : `.${redirectPath}`);
    return redirectPath;
  }

  const publicPath = process.env.PUBLIC_URL || '';
  const publicUrlPath = publicPath.startsWith('http') ? new URL(publicPath).pathname : publicPath;
  const normalizedBase = publicUrlPath.replace(/\/$/, '');
  const routePath = window.location.pathname.replace(normalizedBase, '') || '/';

  return routePath.startsWith('/') ? routePath : `/${routePath}`;
}

function App() {
  const Page = routes[getRoutePath()] || HomePage;
  return <Page />;
}

export default App;
