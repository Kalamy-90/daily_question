import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/playfair-display';
import '@fontsource-variable/plus-jakarta-sans';
import '@/index.css';
import AppRouter from './Router.jsx';

const root = document.getElementById('root');
const app = <AppRouter path={location.pathname} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

function followAnchor() {
  const id = location.hash.slice(1);
  if (id) document.getElementById(id === 'new-features' ? 'features' : id)?.scrollIntoView();
}
document.fonts.ready.then(followAnchor);
