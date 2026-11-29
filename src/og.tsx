// The OpenGraph share card: the hero poster on the wall, laid out wide for
// 1200×630. Rendered by `pnpm og` (scripts/og.mjs) into public/og.jpg.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/anton/400.css';
import '@fontsource/stardos-stencil/700.css';
import './styles.css';
import './og.css';
import heroAscii from './assets/ascii/hero.txt?raw';

function OgCard() {
  return (
    <div className="wall og">
      <p className="stencil" aria-hidden="true">
        POST NO BILLS
      </p>
      <div className="poster og__poster">
        <div className="og__text">
          <h1 className="og__title">
            <mark>Cashew</mark> Everything Around Me
          </h1>
          <div className="advisory">
            <span className="advisory__top">Warning</span>
            <span className="advisory__mid">Contains Nuts</span>
          </div>
        </div>
        <pre className="og__ascii">{heroAscii}</pre>
      </div>
    </div>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('#root missing');

createRoot(root).render(
  <StrictMode>
    <OgCard />
  </StrictMode>,
);
