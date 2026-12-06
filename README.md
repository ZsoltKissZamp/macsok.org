# macsok.org

A Marosvásárhelyi Csocsó Klub (MACSOK) weboldala. React + Vite + TypeScript, négy nyelven (hu, ro, en, de).

## Fejlesztés

```sh
npm install
npm run dev        # helyi szerver
npm run build      # típusellenőrzés + build a dist/ mappába
npm run preview    # a buildelt oldal kipróbálása
```

A szövegek az [src/i18n.ts](src/i18n.ts) fájlban vannak. A magyar a forrás: új szöveget ott kell felvenni, és minden más nyelvbe is (a fordító szól, ha valamelyik hiányzik).

## Deploy

Minden `main`-re pusholt commit után a GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)) lebuildeli az oldalt, és a `dist/` tartalmát a `deploy` ágra teszi. A Plesk ezt az ágat húzza le a macsok.org dokumentumgyökerébe (ugyanúgy, mint a sevent.macsok.org-nál).
