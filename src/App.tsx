import { useEffect, useState } from 'react';
import { LANGS, dictFor, initialLang, saveLang, type Lang } from './i18n';

export function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = dictFor(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
    saveLang(lang);
  }, [lang, t]);

  return (
    <main>
      <nav className="lang" aria-label="Nyelv / Limba / Language / Sprache">
        {LANGS.map((l) => (
          <button key={l.code} type="button" aria-pressed={l.code === lang} onClick={() => setLang(l.code)}>
            {l.label}
          </button>
        ))}
      </nav>

      <header>
        <span className="tag">macsok.org</span>
        <h1>{t.title}</h1>
        <p className="lead">{t.lead}</p>
      </header>

      <section>
        <h2>{t.aboutTitle}</h2>
        <p>{t.aboutText}</p>
      </section>

      <section>
        <h2>{t.whatTitle}</h2>
        <ul>
          <li>{t.what1}</li>
          <li>{t.what2}</li>
          <li>{t.what3}</li>
        </ul>
      </section>

      <section>
        <h2>{t.contactTitle}</h2>
        <p>
          {t.contactText} <a href="mailto:info@macsok.org">info@macsok.org</a>
        </p>
      </section>

      <footer>
        © {new Date().getFullYear()} {t.title}
      </footer>
    </main>
  );
}
