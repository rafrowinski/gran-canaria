# Kontekst projektu

Planer wyjazdu na Gran Canarię (14–26.12.2026; przylot 14.12 18:15, wylot 26.12 18:55; auto z wypożyczalni). Nocleg: Bungalows Doña Rosa, Av. de Alemania 23, Playa del Inglés (27.75099, -15.57363). Projekt skopiowany ze struktury repo `szkocja` (ten sam silnik).

## Struktura

- `index.html` — hub: plan dzień po dniu, rezerwacje, „dobrze wiedzieć”, **kod QR** (inline SVG, działa offline) + przyciski Udostępnij / Kopiuj link.
- `wyspa.html` — zakładki 🏖️ Południe (`m1`/`map-sud`) i 🏔️ Cała wyspa (`m2`/`map-isla`); markery `mk()`, trasy `stops()`, tabele tematyczne, `window.SITE` + `SITE_INIT()`.
- `engine.js` / `style.css` — kopia silnika ze `szkocja` + kategoria `view` (🌄 widoki/foto), `showTab` do 8 zakładek, kolory tras d0/d4–d7, `.qrbox`, `.warn`, style druku.
- `sw.js` + `manifest.webmanifest` + `icon-*.png` — PWA offline (precache stron, Leafleta, QR; runtime cache kafelków OSM i zdjęć z Wiki/Commons — zapisuje się to, co obejrzane online).
- `qr.svg` / `qr.png` — QR z adresem `https://rafrowinski.github.io/gran-canaria/` (zmiana adresu → wygeneruj na nowo i podmień też SVG w index.html).

## Filtry specjalne

- 📸 tylko instagramowe — regex `📸` w opisie markera.
- 🤠 western i film — `western|film|moby|kowboj|🤠`.

## Trasy dzienne

m1: 15.12 wydmy/latarnia (d0), 16.12 Sioux City + Holiday World (d1), 18.12 Mogán/zachód (d3a, domyślnie wyłączona).
m2: 17.12 góry/Nublo (d2), 20.12 północ (d4), 22.12 Las Palmas (d5), 23.12 Agaete (d6), 24.12 kaniony + Wigilia (d7).

## Pułapki

- Współrzędne wpisane z pamięci modelu — photon.komoot.io nie był osiągalny przy tworzeniu. Pinezki oznaczone „(pinezka ≈)” są najmniej pewne; link „Mapy” szuka po nazwie, więc nawigacja działa poprawnie. Do weryfikacji przy następnej sesji.
- Tytuły Wikipedii też niezweryfikowane REST-em (silnik i tak spada do Commons search/geosearch).
- Committy po polsku; użytkownik sam robi `git push` (GitHub Pages, repo `gran-canaria`).
- Zainteresowania do doboru miejsc: western, instagramowe miejsca, mroczna/pradawna historia, lokacje filmowe, baśniowa natura, gitary/stary rock, perfumy, seafood, coastery.

## Restauracje i trasy (13.12)

- Restauracje: top TripAdvisor (stan z października 2026) + Google Places (oceny i współrzędne z Google, grudzień 2026). Kategoria `food`, opis zaczyna się od „TA x.x ★ · G x.x”. Dni zamknięcia sprawdzone pod dni planu.
- Trasy: top 12 z komoot discover (lista czytana przez Chrome użytkownika; komoot blokuje WebFetch). Kategoria `hike`, starty przybliżone („pinezka ≈”).
- 16.12 dodane: 3 knajpy koło domku (La Perla Negra, Shortys, Rías Bajas) i 11 na północy (Arucas, Firgas, Gáldar, Sardina, Agaete, Las Palmas) — godziny z Google sprawdzone pod 20, 22 i 23.12.
- 16.12 dodane też 6 knajp w północnej części Playa del Inglés / San Fernando / Sonnenland (KAtares, La Tasquita Canaria, El Rinconcito Andaluz, Abrasa Grill, DeTapeo!, Tapico).
- Z knajp dodanych 16.12 pinezki na mapie mają tylko te z ponad 500 opiniami Google; pozostałe 7 jest tylko w tabelach.
