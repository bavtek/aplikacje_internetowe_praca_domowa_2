export const NAV_LINKS = [
  { href: '#licznik', label: 'Licznik' },
  { href: '#atrakcje', label: 'Atrakcje' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#faq', label: 'FAQ' },
];

export const FILTER_CATEGORIES = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'miasta', label: 'Miasta' },
  { id: 'zabytki', label: 'Zabytki' },
  { id: 'przyroda', label: 'Przyroda' },
];

export const ATTRACTIONS = [
  {
    id: 1,
    category: 'zabytki',
    image: 'img/rynek_praga.jpg',
    alt: 'Rynek Staromiejski w Pradze',
    title: 'Rynek Staromiejski',
    description:
      'Malowniczy plac w sercu Pragi z zegarem astronomicznym, gotyckim kościołem Tyńskim i kolorowymi kamienicami wokół',
  },
  {
    id: 2,
    category: 'zabytki',
    image: 'img/most_karola.jpg',
    alt: 'Most Karola',
    title: 'Most Karola',
    description:
      'Średniowieczny kamienny most na Wełtawie, ozdobiony barokowymi rzeźbami i łączący Stare Miasto z dzielnicą Malá Strana',
  },
  {
    id: 3,
    category: 'miasta',
    image: 'img/pilzno_piwo.jpg',
    alt: 'Pilzno',
    title: 'Pilzno',
    description:
      'Światowa stolica piwa pilzneńskiego z browarem Pilsner Urquell, podziemnymi piwnicami i urokliwym rynkiem w centrum',
  },
  {
    id: 4,
    category: 'przyroda',
    image: 'img/skalne_miasto.jpg',
    alt: 'Hruboskalskie skalne miasto',
    title: 'Hruboskalskie skalne miasto',
    description:
      'Rezerwat przyrody z setkami piaskowcowych wież i skał, tworzących labirynt ścieżek, punktów widokowych i zakątków',
  },
  {
    id: 5,
    category: 'zabytki',
    image: 'img/zamek_trosky.jpg',
    alt: 'Zamek Trosky',
    title: 'Zamek Trosky',
    description:
      'Ruiny średniowiecznego zamku na dwóch bazaltowych skałach, których sylwetka góruje nad krajobrazem Czeskiego Raju',
  },
  {
    id: 6,
    category: 'miasta',
    image: 'img/czeski_cieszyn.jpg',
    alt: 'Czeski Cieszyn',
    title: 'Czeski Cieszyn',
    description:
      'Czeska część miasta podzielonej rzeką Olzą, połączona z polskim Cieszynem mostami i wspólną, pograniczną historią',
  },
  {
    id: 7,
    category: 'przyroda',
    image: 'img/czeska_szwajcaria.jpg',
    alt: 'Czeska Szwajcaria',
    title: 'Czeska Szwajcaria',
    description:
      'Park narodowy z formacjami skalnymi, głębokimi wąwozami i słynną bramą Pravčická brána, największą w Europie',
  },
];

export const GALLERY_IMAGES = Array.from({ length: 11 }, (_, index) => ({
  id: index + 1,
  src: `img/czechy_${index + 1}.jpg`,
  alt: `Czechy ${index + 1}`,
}));

export const FAQ_ITEMS = [
  {
    id: 1,
    question: 'Czy do Czech potrzebny jest paszport?',
    answer:
      'Nie, Czechy należą do strefy Schengen, więc obywatele Polski mogą podróżować tam z samym dowodem osobistym. Warto jednak mieć go zawsze przy sobie, bo na granicy mogą zdarzyć się kontrole.',
  },
  {
    id: 2,
    question: 'Jaką walutą płaci się w Czechach?',
    answer:
      'W Czechach obowiązuje korona czeska (CZK), a nie euro. W większych miastach i turystycznych miejscach zapłacisz kartą, ale w małych miejscowościach, schroniskach i przy kasach niektórych zamków przyda się gotówka. Unikaj kantorów w centrum Pragi, bo kursy bywają tam bardzo niekorzystne.',
  },
  {
    id: 3,
    question: 'Kiedy jest najlepszy czas na wycieczkę do Czech?',
    answer:
      'Najlepsze są późna wiosna (maj–czerwiec) i wczesna jesień (wrzesień–październik), kiedy pogoda sprzyja zwiedzaniu, a tłumy są mniejsze niż latem. Zimą warto odwiedzić Pragę ze względu na jarmarki bożonarodzeniowe, a w Karkonoszach i na Szumawie można pojeździć na nartach.',
  },
  {
    id: 4,
    question: 'Czy Czechy to bezpieczny kraj na podróż?',
    answer:
      'Tak, Czechy regularnie znajdują się w czołówce najbezpieczniejszych krajów świata. Jedyne, na co warto uważać, to kieszonkowcy w mocno zatłoczonych miejscach turystycznych oraz nieuczciwe taksówki.',
  },
  {
    id: 5,
    question: 'Czy w Czechach można dogadać się po polsku?',
    answer:
      'W regionach przygranicznych, takich jak okolice Czeskiego Cieszyna, często tak. Czeski i polski są do siebie podobne, więc w wielu sytuacjach da się porozumieć, mówiąc powoli i prosto. W Pradze i innych popularnych miejscach turystycznych bez problemu dogadasz się po angielsku.',
  },
];
