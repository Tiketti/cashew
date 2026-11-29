import { type CSSProperties, useEffect, useState } from 'react';
import heroAscii from './assets/ascii/hero.txt?raw';
import { LINER_NOTES, SIDES, SITE } from './content';

const asciiCols = Math.max(...heroAscii.split('\n').map((l) => l.length));

const tilt = (deg: number) => ({ '--tilt': `${deg}deg` }) as CSSProperties;

export function App() {
  return (
    <div className="wall">
      <p className="stencil" aria-hidden="true">
        POST NO BILLS
      </p>

      <main className="posters">
        <header className="poster" style={tilt(-1.5)}>
          <h1 className="title">
            <mark>Cashew</mark> Everything Around Me
          </h1>
          <pre
            className="ascii"
            role="img"
            aria-label="ASCII illustration of a cashew"
            style={{ '--cols': asciiCols } as CSSProperties}
          >
            {heroAscii}
          </pre>
          <div className="advisory" role="img" aria-label="Warning: contains nuts">
            <span className="advisory__top">Warning</span>
            <span className="advisory__mid">Contains Nuts</span>
          </div>
        </header>

        <Tracklist />

        <section className="poster" style={tilt(-0.8)}>
          <h2>Liner notes</h2>
          {LINER_NOTES.map((line) => (
            <p key={line} className="mono">
              {line}
            </p>
          ))}
        </section>

        <TearOffs />
      </main>

      <p className="stencil stencil--low" aria-hidden="true">
        POST NO BILLS
      </p>
    </div>
  );
}

const EXPLORED_KEY = 'tracks-explored';

// Storage can be missing or throw (private mode, blocked site data)
function readExplored() {
  try {
    return localStorage.getItem(EXPLORED_KEY) === '1';
  } catch {
    return false;
  }
}

function saveExplored() {
  try {
    localStorage.setItem(EXPLORED_KEY, '1');
  } catch {
    // Fine: the hint just comes back next visit
  }
}

function Tracklist() {
  const [open, setOpen] = useState<string | null>(null);
  // Hint at the first track until someone has opened any photo, ever
  const [explored, setExplored] = useState(readExplored);

  // Opening a track closes the one above it, which pulls the page up and can
  // leave only the bottom of the new photo on screen. Bring the opened track
  // to the top unless it's already sitting in the top part of the screen.
  useEffect(() => {
    if (!open) return;
    const row = document.querySelector(`[data-track="${open}"]`);
    if (!row) return;
    const { top } = row.getBoundingClientRect();
    if (top >= 0 && top <= window.innerHeight * 0.4) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
  }, [open]);

  return (
    <section className="poster" style={tilt(1.2)}>
      {SIDES.map(({ side, tracks }) => (
        <div key={side}>
          <h2>Side {side}</h2>
          <ol className="tracks">
            {tracks.map((t, i) => {
              const id = `${side}${i}`;
              return (
                <li key={id} data-track={id}>
                  <button
                    type="button"
                    className={
                      !explored && id === `${SIDES[0].side}0` ? 'track track--hint' : 'track'
                    }
                    aria-expanded={open === id}
                    onClick={() => {
                      setOpen(open === id ? null : id);
                      setExplored(true);
                      saveExplored();
                    }}
                  >
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <span className="track__name">{t.name}</span>
                    <span className="mono">{t.time}</span>
                  </button>
                  {open === id &&
                    (t.photo ? (
                      <img className="xerox" src={t.photo} alt={t.name} />
                    ) : (
                      <div className="xerox xerox--pending mono">photo pending</div>
                    ))}
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </section>
  );
}

type TabState = 'up' | 'ripping' | 'gone';
const TAB_COUNT = 8;

function TearOffs() {
  // A couple already torn off, for realism
  const [tabs, setTabs] = useState<TabState[]>(() =>
    Array.from({ length: TAB_COUNT }, (_, i) =>
      // Strips 1 and 7 are already gone
      i === 0 || i === 6 ? 'gone' : 'up',
    ),
  );
  const set = (i: number, s: TabState) => setTabs((prev) => prev.map((p, j) => (j === i ? s : p)));

  return (
    <section className="tearoff" style={tilt(0.6)}>
      <div className="poster poster--tabs">
        <h2>Hit me up</h2>
        <p className="mono">
          Take one. Or DM{' '}
          <a
            className="handle"
            href={`https://www.instagram.com/${SITE.instagram}/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            @{SITE.instagram}
          </a>
          .
        </p>
      </div>
      <ul className="tabs">
        {tabs.map((state, i) => (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length static list
            key={i}
            className={`tab tab--${state}`}
            onAnimationEnd={() => set(i, 'gone')}
          >
            {state !== 'gone' && (
              <button type="button" onClick={() => set(i, 'ripping')}>
                <span className="tab__text">{SITE.tab.text}</span>
                <span className="tab__emoji">{SITE.tab.emoji}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
