import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { readRoute, upgradeLegacyUrl } from './app/routing';
import { preloadSection } from './components/lazyViews';

function mount() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

upgradeLegacyUrl();
const { home, section } = readRoute();
const ready = preloadSection[section]();
// The homepage opens on the hero, so it does not wait. A section page keeps its server-rendered
// HTML until the section can replace it in one step.
if (home) mount();
else ready.then(mount);
