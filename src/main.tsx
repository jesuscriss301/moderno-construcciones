import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/montserrat/wght.css';
import './styles.css';
import App from './App';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App path={location.pathname} />
  </StrictMode>
);

// En producción cada página ya viene pre-renderizada (buena para Google): solo se "activa".
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
