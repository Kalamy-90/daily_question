import React, { useEffect, useState } from 'react';
import App from './App';
import TermsOfService from './components/legal/TermsOfService';
import PrivacyPolicy from './components/legal/PrivacyPolicy';
import { LanguageProvider } from './lib/LanguageContext';

export const routes = [
  { path: '/', page: App, title: 'Daily Question – Bot Discord gratuit de quiz quotidiens', description: 'Programmez vos quiz Discord en français ou en anglais, créez des QCM et récompensez les meilleurs joueurs de votre serveur.' },
  { path: '/en/', page: App, title: 'Daily Question – Free daily quiz bot for Discord', description: 'Schedule daily Discord quizzes in English and French, add your own questions and reward players with roles.' },
  { path: '/conditions-utilisation/', page: TermsOfService, title: 'Conditions d’utilisation | Daily Question', description: 'Conditions d’utilisation du bot Discord Daily Question.' },
  { path: '/en/terms/', page: TermsOfService, title: 'Terms of service | Daily Question', description: 'Terms of service for the Daily Question Discord bot.' },
  { path: '/politique-confidentialite/', page: PrivacyPolicy, title: 'Politique de confidentialité | Daily Question', description: 'Découvrez les données utilisées par Daily Question et comment demander leur suppression.' },
  { path: '/en/privacy/', page: PrivacyPolicy, title: 'Privacy policy | Daily Question', description: 'Learn what Daily Question stores and how to request data deletion.' },
];

function routeFor(path) {
  return routes.find(r => r.path === path.replace(/\/?$/, '/')) || routes[0];
}

export default function AppRouter({ path }) {
  const [route, setRoute] = useState(() => routeFor(path));
  const Page = route.page;
  const language = route.path.startsWith('/en/') ? 'en' : 'fr';

  useEffect(() => {
    const onPopState = () => setRoute(routeFor(location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = route.title;
    const canonical = document.querySelector('link[rel="canonical"]');
    const url = new URL(route.path, canonical?.href || location.origin);
    if (canonical) canonical.href = url.href;
    const metadata = {
      'name="description"': route.description,
      'property="og:title"': route.title,
      'property="og:description"': route.description,
      'property="og:url"': url.href,
      'property="og:image"': new URL('/share-' + language + '.jpg', url).href,
    };
    for (const [selector, value] of Object.entries(metadata)) {
      document.querySelector('meta[' + selector + ']')?.setAttribute('content', value);
    }
  }, [route, language]);

  function changeLanguage(next) {
    const target = routes.find(r => r.page === Page && r.path.startsWith('/en/') === (next === 'en'));
    history.pushState(null, '', target.path + location.search + location.hash);
    setRoute(target);
  }

  return (
    <LanguageProvider language={language} onLanguageChange={changeLanguage}>
      <Page />
    </LanguageProvider>
  );
}
