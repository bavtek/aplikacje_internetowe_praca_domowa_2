import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import Attractions from './components/Attractions';
import Gallery from './components/Gallery';
import Faq from './components/Faq';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import {
  NAV_LINKS,
  FILTER_CATEGORIES,
  ATTRACTIONS,
  GALLERY_IMAGES,
  FAQ_ITEMS,
} from './data/czechData';

export default function App() {
  return (
    <>
      <Header brandName="Czechy na luzie" links={NAV_LINKS} />
      <main>
        <Hero
          title="Poznaj Czechy z innej strony"
          subtitle="Odkryj z nami kraj Szwejka i Krecika, zasmakuj lokalnych knedelków i złotego pilznera, a na koniec zgub się w malowniczych uliczkach Pragi"
          ctaText="Zobacz atrakcje"
          ctaHref="#atrakcje"
          backgroundImage="img/hero.jpg"
        />
        <Countdown heading="Do wakacji zostało" />
        <Attractions
          attractions={ATTRACTIONS}
          categories={FILTER_CATEGORIES}
        />
        <Gallery images={GALLERY_IMAGES} />
        <Faq items={FAQ_ITEMS} />
      </main>
      <Footer
        author="Bartłomiej Topyła"
        year={2026}
        repoUrl="https://github.com/bavtek/aplikacje_internetowe_praca_domowa_2"
        previousRepoUrl="https://github.com/bavtek/aplikacje_internetowe_praca_domowa_1"
      />
      <BackToTop />
    </>
  );
}
