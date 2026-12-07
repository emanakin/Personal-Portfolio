import Head from 'next/head';
import { useEffect, useRef, useState } from 'react';
import styles from '@/styles/components/ModelPortfolio.module.css';

const name = 'Emmanuel Akinlosotu';
const url = 'https://www.emmanuelakinlosotu.com/portfolio';
const card = '/modeling/emmanuel-akinlosotu-comp-card.pdf';
const instagram = 'https://www.instagram.com/emxnakin/';
const photoUrl = (photo) => `/modeling/${photo.file}.jpg`;
const themeKey = 'emmanuel-model-portfolio-theme';
const themeScript = `
  (() => {
    let saved;
    try { saved = localStorage.getItem(${JSON.stringify(themeKey)}); } catch {}
    const dark = matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved === 'light' || saved === 'dark' ? saved : dark ? 'dark' : 'light';
    document.documentElement.dataset.portfolioTheme = theme;
    document.getElementById('portfolio-theme-color')?.setAttribute('content', theme === 'dark' ? '#191715' : '#faf9f6');
  })();
`;

const portrait = {
  file: 'front-portrait', label: 'Front portrait',
  alt: 'Emmanuel facing the camera in a black T-shirt', width: 1068, height: 1600,
};

const gallery = [
  { file: 'three-quarter', label: 'Three-quarter', alt: 'Three-quarter portrait in a black T-shirt', width: 1068, height: 1600 },
  { file: 'full-length-angle', label: 'Full length · angled', alt: 'Standing at an angle in a black T-shirt and dark jeans', width: 1303, height: 1600 },
  { file: 'profile', label: 'Side profile', alt: 'Side profile in a black T-shirt', width: 1500, height: 1001 },
  { file: 'full-length-front', label: 'Full length · front', alt: 'Full length standing portrait in a black T-shirt and blue jeans', width: 1256, height: 1600 },
  { file: 'smiling', label: 'Smiling portrait', alt: 'Smiling directly at the camera in a black T-shirt', width: 1500, height: 1001 },
  { file: 'commercial', label: 'Commercial', alt: 'Seated portrait in a taupe shirt and blue jeans', width: 1068, height: 1600 },
];

const measurements = [
  ['Height', '6′ 2″', '188 cm'],
  ['Chest', '41″', '104.1 cm'],
  ['Waist', '31″', '78.7 cm'],
  ['Hips', '37″', '94 cm'],
  ['Inseam', '32″', '81.3 cm'],
  ['Shoes', 'US men’s 9.5'],
  ['Hair', 'Black'],
  ['Eyes', 'Dark brown'],
];

function Photo({ photo, eager, className }) {
  // These JPEGs are already sized for this page and work on static hosting.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={photoUrl(photo)} alt={photo.alt}
    width={photo.width} height={photo.height} loading={eager ? 'eager' : 'lazy'} className={className} />;
}

function Measurements({ values = measurements }) {
  return (
    <dl className={styles.stats}>
      {values.map(([label, value, metric]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}{metric && <small>{metric}</small>}</dd>
        </div>
      ))}
    </dl>
  );
}

function CompCard() {
  const cardPhotos = [gallery[0], gallery[3], gallery[2], gallery[5]];
  return (
    <section className={styles.printCard}>
      <header>
        <h2>{name}</h2>
        <p>Model portfolio · Toronto, Canada</p>
      </header>
      <div className={styles.cardPhotos}>
        <Photo photo={portrait} />
        <div>
          {cardPhotos.map((photo) => <Photo key={photo.file} photo={photo} className={styles[photo.file]} />)}
        </div>
      </div>
      <Measurements />
      <footer>
        <a href={url}>emmanuelakinlosotu.com/portfolio</a>
        <a href={instagram}>@emxnakin</a>
      </footer>
    </section>
  );
}

function ThemeSwitch() {
  const preference = useRef(null);
  const [theme, setTheme] = useState(null);

  function applyTheme(value) {
    document.documentElement.dataset.portfolioTheme = value;
    document.getElementById('portfolio-theme-color')?.setAttribute('content', value === 'dark' ? '#191715' : '#faf9f6');
    setTheme(value);
  }

  useEffect(() => {
    const device = window.matchMedia('(prefers-color-scheme: dark)');
    try {
      const saved = window.localStorage.getItem(themeKey);
      if (saved === 'light' || saved === 'dark') preference.current = saved;
    } catch {
      // Theme controls still work when storage is disabled.
    }
    function syncDevice() {
      applyTheme(preference.current ?? (device.matches ? 'dark' : 'light'));
    }
    syncDevice();
    if (device.addEventListener) {
      device.addEventListener('change', syncDevice);
      return () => device.removeEventListener('change', syncDevice);
    }
    device.addListener(syncDevice);
    return () => device.removeListener(syncDevice);
  }, []);

  function selectTheme(value) {
    preference.current = value;
    applyTheme(value);
    try { window.localStorage.setItem(themeKey, value); } catch {}
  }

  return (
    <div className={styles.themeSwitch} role="group" aria-label="Color theme">
      <button type="button" aria-pressed={theme === 'light'} onClick={() => selectTheme('light')}>Light</button>
      <button type="button" aria-pressed={theme === 'dark'} onClick={() => selectTheme('dark')}>Dark</button>
    </div>
  );
}

export default function ModelPortfolio() {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);
  const description = 'Modeling portfolio, measurements and comp card for Emmanuel Akinlosotu, based in Toronto, Canada.';

  function openPhoto(event, photo) {
    if (typeof dialog.current?.showModal !== 'function' ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setSelected(photo);
    dialog.current.showModal();
  }

  return (
    <div className={styles.page}>
      <Head>
        <title>{`${name} · Model Portfolio`}</title>
        <meta name="description" content={description} />
        <meta name="theme-color" content="#faf9f6" id="portfolio-theme-color" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${name} · Model Portfolio`} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${new URL(url).origin}/modeling/front-portrait.jpg`} />
        <meta property="og:image:alt" content={portrait.alt} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <div className={styles.screen}>
        <header className={styles.bar}>
          <a className={styles.brand} href="/portfolio">Model portfolio</a>
          <ThemeSwitch />
          <nav aria-label="Portfolio">
            <a href="#photos">Photos</a>
            <a href="#measurements">Measurements</a>
            <a href={card} download>Comp card</a>
          </nav>
        </header>

        <main>
          <section className={styles.hero} aria-labelledby="portfolio-title">
            <div className={styles.intro}>
              <p className={styles.location}>Toronto, Canada</p>
              <h1 id="portfolio-title">Emmanuel<br />Akinlosotu</h1>
              <p className={styles.specialty}>Fashion &amp; commercial modeling</p>
              <div className={styles.quickStats}>
                <Measurements values={measurements.slice(0, 3)} />
              </div>
              <div className={styles.actions}>
                <a className={styles.download} href={card} download>Download comp card</a>
                <a href="#measurements">All measurements</a>
              </div>
            </div>
            <a href={photoUrl(portrait)} className={`${styles.photoLink} ${styles.heroPhoto}`}
              aria-label="Enlarge front portrait" onClick={(event) => openPhoto(event, portrait)}>
              <Photo photo={portrait} eager />
            </a>
          </section>

          <section id="photos" className={styles.section}>
            <h2>Selected photos</h2>
            <div className={styles.gallery}>
              {gallery.map((photo) => (
                <figure key={photo.file}>
                  <a href={photoUrl(photo)} className={`${styles.photoLink} ${styles[photo.file] || ''}`}
                    aria-label={`Enlarge ${photo.label.toLowerCase()}`} onClick={(event) => openPhoto(event, photo)}>
                    <Photo photo={photo} />
                  </a>
                  <figcaption>{photo.label}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section id="measurements" className={`${styles.section} ${styles.measurements}`}>
            <h2>Measurements</h2>
            <Measurements />
          </section>
        </main>

        <footer className={styles.footer}>
          <span>{name}</span>
          <a href={instagram}>Instagram · @emxnakin</a>
        </footer>
      </div>

      <dialog ref={dialog} className={styles.dialog} aria-label={selected?.label ?? 'Portfolio photo'}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div>
          <form method="dialog"><button type="submit">Close</button></form>
          {selected && <Photo photo={selected} eager />}
        </div>
      </dialog>
      <CompCard />
    </div>
  );
}

ModelPortfolio.standalone = true;
