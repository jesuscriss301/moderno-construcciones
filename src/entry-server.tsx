/** Solo se usa al compilar: genera el HTML de cada página para Google y la IA. */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { allRoutes } from './routes';
import { buildJsonLd } from './seo';

export const routes = allRoutes;

export function render(path: string) {
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>
  );
}

export function jsonLd(path: string) {
  return buildJsonLd(path)
    .map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');
}
