# Czechy na luzie (React + Vite)

Responsywna aplikacja webowa o Czechach: atrakcjach turystycznych, ciekawostkach i praktycznych informacjach dla osób planujących wyjazd. Projekt stanowi migrację oraz rozwinięcie wcześniejszej statycznej strony internetowej do biblioteki React z automatycznym wdrażaniem na GitHub Pages za pomocą GitHub Actions.

* **🔗 Strona na żywo (GitHub Pages):** <https://bavtek.github.io/aplikacje_internetowe_praca_domowa_2/>
* **📦 Repozytorium GitHub:** <https://github.com/bavtek/aplikacje_internetowe_praca_domowa_2>
* **⏪ Poprzednia wersja projektu (HTML/CSS/JS):** <https://github.com/bavtek/aplikacje_internetowe_praca_domowa_1>

## Opis projektu

Aplikacja przedstawia Czechy w lekkiej, przystępnej formie i rozwija pierwotny projekt poprzez podział interfejsu na niezależne komponenty React, przekazywanie danych przez `props` oraz zarządzanie stanem z użyciem `useState`. Na stronie znajdują się:

* sekcja powitalna (Hero) z zachętą do zwiedzania,
* licznik odliczający czas do wakacji,
* katalog atrakcji (miasta, zabytki, przyroda) z filtrowaniem oraz interaktywną tabelą planu wycieczki,
* galeria zdjęć z pełnoekranowym podglądem (Lightbox),
* sekcja FAQ z rozwijanymi odpowiedziami na najczęstsze pytania podróżnych.

Całość zachowuje pełną responsywność na komputerach stacjonarnych (np. 1366 px) oraz urządzeniach mobilnych (375–390 px).

## Funkcjonalności w React

### Zachowane i przepisane na React (z poprzedniej wersji)

* **Licznik do wakacji (`Countdown`)**: odlicza dni, godziny, minuty i sekundy do 1 lipca z wykorzystaniem `useState` i `useEffect` (po tej dacie automatycznie przestawia się na kolejny rok).
* **Filtrowanie atrakcji (`Attractions`)**: przyciski kategorii pozwalają wyświetlić wszystkie miejsca lub przefiltrować je według typu (*Miasta*, *Zabytki*, *Przyroda*).
* **Rozwijane FAQ (`Faq`)**: kliknięcie pytania rozwija lub zwija odpowiedź (z obsługą atrybutu `aria-expanded`).
* **Responsywne menu (`Header`)**: na mniejszych ekranach nawigacja przełącza się w menu mobilne zamykane przyciskiem, klawiszem `Escape` lub kliknięciem w odnośnik.
* **Przycisk powrotu na górę (`BackToTop`)**: pojawia się dynamicznie po przewinięciu strony w dół.

### Nowe funkcjonalności (oparte o `useState`)

* **Interaktywny plan wycieczki (`Attractions` + `AttractionCard`)**: możliwość dodawania wybranych atrakcji do osobistego planu wycieczki oraz zarządzania nimi w przejrzystej tabeli (usuwanie pojedynczych pozycji lub wyczyszczenie całego planu).
* **Podgląd zdjęć w galerii – Lightbox (`Gallery`)**: kliknięcie dowolnej miniatury otwiera zdjęcie w pełnoekranowym oknie modalnym z nawigacją *Poprzednie* / *Następne* oraz licznikiem slajdów.

## Architektura komponentów

Aplikacja została podzielona na 9 wyspecjalizowanych komponentów React zasilanych danymi z pliku `src/data/czechData.js` za pomocą `props`:

* `Header.jsx` – nagłówek strony wraz z responsywną nawigacją,
* `Hero.jsx` – baner powitalny z tłem i przyciskiem akcji,
* `Countdown.jsx` – zegar odliczający czas do wakacji,
* `Attractions.jsx` – sekcja atrakcji z filtrowaniem oraz tabelą planu wycieczki,
* `AttractionCard.jsx` – pojedyncza karta atrakcji z przyciskiem dodawania do planu,
* `Gallery.jsx` – siatka zdjęć połączona z modalem Lightbox,
* `Faq.jsx` – interaktywna lista pytań i odpowiedzi,
* `Footer.jsx` – stopka z informacjami o autorze, repozytoriach i źródłach zdjęć,
* `BackToTop.jsx` – przycisk płynnego przewijania na górę strony.

## Wykorzystane technologie

* **React 19 i JSX**: budowa interfejsu użytkownika w oparciu o komponenty funkcyjne, `props`, `useState`, `useEffect` oraz obsługę zdarzeń,
* **Vite**: środowisko deweloperskie i bundler do budowania aplikacji produkcyjnej,
* **JavaScript (ES6+)**: logika aplikacji oraz operacje na tablicach i datach,
* **HTML5 i CSS3**: semantyczna struktura dokumentu, zmienne CSS, Flexbox, CSS Grid oraz media queries,
* **Node.js i npm**: zarządzanie zależnościami i skryptami projektu,
* **Git i GitHub**: kontrola wersji oraz historia zmian projektu,
* **GitHub Actions i GitHub Pages**: automatyczny proces CI/CD (`git push` → instalacja zależności → `npm run build` → wdrożenie na GitHub Pages).

## Uruchomienie projektu lokalnie

Aby uruchomić aplikację na własnym komputerze, wymagane jest środowisko **Node.js** (wraz z **npm**).

1. Sklonuj repozytorium:

   ```bash
   git clone https://github.com/bavtek/aplikacje_internetowe_praca_domowa_2.git
   ```
2. Przejdź do katalogu projektu:

   ```bash
   cd aplikacje_internetowe_praca_domowa_2
   ```
3. Zainstaluj wymagane zależności:

   ```bash
   npm install
   ```
4. Uruchom lokalny serwer deweloperski:

   ```bash
   npm run dev
   ```
5. Otwórz adres wyświetlony w terminalu (domyślnie `http://localhost:5173/aplikacje_internetowe_praca_domowa_2/`).

Aby zbudować wersję produkcyjną aplikacji do katalogu `dist/`:

```bash
npm run build
```

## Struktura projektu

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # konfiguracja automatycznego wdrażania GitHub Actions
├── public/
│   └── img/                    # zasoby graficzne użyte na stronie
├── src/
│   ├── components/             # komponenty React
│   │   ├── AttractionCard.jsx
│   │   ├── Attractions.jsx
│   │   ├── BackToTop.jsx
│   │   ├── Countdown.jsx
│   │   ├── Faq.jsx
│   │   ├── Footer.jsx
│   │   ├── Gallery.jsx
│   │   ├── Header.jsx
│   │   └── Hero.jsx
│   ├── data/
│   │   └── czechData.js        # dane przekazywane do komponentów przez props
│   ├── App.css                 # arkusz stylów aplikacji
│   ├── App.jsx                 # główny komponent łączący sekcje strony
│   └── main.jsx                # punkt wejścia aplikacji React
├── index.html                  # główny szablon HTML
├── package.json                # zależności i skrypty npm
├── vite.config.js              # konfiguracja Vite (w tym parametr base)
└── README.md                   # dokumentacja projektu
```

## Źródło zdjęć

Zdjęcia pochodzą z serwisu [Pexels](https://www.pexels.com).

## Autor

Bartłomiej Topyła