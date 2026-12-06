// Translations. Hungarian is the source: its keys are the Key type, and every other
// language must define all of them (the compiler checks).

const hu = {
  pageTitle: 'MACSOK – Marosvásárhelyi Csocsó Klub',
  description: 'A Marosvásárhelyi Csocsó Klub (MACSOK) hivatalos weboldala.',
  title: 'Marosvásárhelyi Csocsó Klub',
  lead: 'Üdv a MACSOK weboldalán! Ez a marosvásárhelyi csocsósok közösségének otthona.',
  aboutTitle: 'Kik vagyunk?',
  aboutText: 'Csocsórajongók baráti társasága Marosvásárhelyen. Kezdőket és tapasztalt játékosokat egyaránt szívesen látunk, akár csak egy jó játékra, akár versenyzésre.',
  whatTitle: 'Mit csinálunk?',
  what1: 'Rendszeres közös játék',
  what2: 'Helyi versenyek és bajnokságok',
  what3: 'Részvétel más városok versenyein',
  contactTitle: 'Kapcsolat',
  contactText: 'Szeretnél csatlakozni vagy kérdésed van? Írj nekünk:',
};

export type Key = keyof typeof hu;
export type Dict = Record<Key, string>;

const ro: Dict = {
  pageTitle: 'MACSOK – Clubul de Fotbal de Masă Târgu Mureș',
  description: 'Site-ul oficial al Clubului de Fotbal de Masă Târgu Mureș (MACSOK).',
  title: 'Clubul de Fotbal de Masă Târgu Mureș',
  lead: 'Bine ai venit pe site-ul MACSOK! Aici se adună comunitatea jucătorilor de fotbal de masă din Târgu Mureș.',
  aboutTitle: 'Cine suntem?',
  aboutText: 'Un grup prietenos de pasionați de fotbal de masă din Târgu Mureș. Atât începătorii, cât și jucătorii experimentați sunt bineveniți, fie pentru un joc bun, fie pentru competiție.',
  whatTitle: 'Ce facem?',
  what1: 'Sesiuni de joc regulate',
  what2: 'Turnee și campionate locale',
  what3: 'Participare la turnee în alte orașe',
  contactTitle: 'Contact',
  contactText: 'Vrei să ni te alături sau ai o întrebare? Scrie-ne:',
};

const en: Dict = {
  pageTitle: 'MACSOK – Târgu Mureș Foosball Club',
  description: 'Official website of the Târgu Mureș Foosball Club (MACSOK).',
  title: 'Târgu Mureș Foosball Club',
  lead: 'Welcome to the MACSOK website! This is the home of the foosball community in Târgu Mureș.',
  aboutTitle: 'Who are we?',
  aboutText: 'A friendly group of foosball fans in Târgu Mureș. Beginners and experienced players are equally welcome, whether you just want a good game or a real competition.',
  whatTitle: 'What do we do?',
  what1: 'Regular play sessions',
  what2: 'Local tournaments and leagues',
  what3: 'Taking part in tournaments in other cities',
  contactTitle: 'Contact',
  contactText: 'Want to join or have a question? Write to us:',
};

const de: Dict = {
  pageTitle: 'MACSOK – Tischfußballclub Târgu Mureș',
  description: 'Offizielle Website des Tischfußballclubs Târgu Mureș (MACSOK).',
  title: 'Tischfußballclub Târgu Mureș',
  lead: 'Willkommen auf der Website von MACSOK! Hier ist die Tischfußball-Community von Târgu Mureș zu Hause.',
  aboutTitle: 'Wer sind wir?',
  aboutText: 'Eine freundliche Gemeinschaft von Kicker-Fans in Târgu Mureș. Anfänger und erfahrene Spieler sind gleichermaßen willkommen – ob für ein gutes Spiel oder für den Wettkampf.',
  whatTitle: 'Was machen wir?',
  what1: 'Regelmäßige gemeinsame Spielabende',
  what2: 'Lokale Turniere und Ligen',
  what3: 'Teilnahme an Turnieren in anderen Städten',
  contactTitle: 'Kontakt',
  contactText: 'Du möchtest mitmachen oder hast eine Frage? Schreib uns:',
};


export type Lang = 'hu' | 'ro' | 'en' | 'de';

export const LANGS: Array<{ code: Lang; label: string; dict: Dict }> = [
  { code: 'hu', label: 'HU', dict: hu },
  { code: 'ro', label: 'RO', dict: ro },
  { code: 'en', label: 'EN', dict: en },
  { code: 'de', label: 'DE', dict: de },
];

const isLang = (v: unknown): v is Lang => LANGS.some((l) => l.code === v);

/** ?lang= in the URL, then the saved choice, then the browser's languages, else Hungarian. */
export function initialLang(): Lang {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (isLang(saved)) return saved;
  } catch {
    /* storage unavailable */
  }
  for (const l of navigator.languages ?? [navigator.language]) {
    const code = (l || '').slice(0, 2).toLowerCase();
    if (isLang(code)) return code;
  }
  return 'hu';
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem('lang', lang);
  } catch {
    /* storage unavailable */
  }
}

export const dictFor = (lang: Lang): Dict => LANGS.find((l) => l.code === lang)!.dict;
