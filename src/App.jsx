import Preloader from './components/Preloader.jsx';
import Header from './components/Header.jsx';
import HeroSection from './components/HeroSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import TechstackSection from './components/TechstackSection.jsx';
import PortfolioSection from './components/PortfolioSection.jsx';
import ClientsSection from './components/ClientsSection.jsx';
import TeamSection from './components/TeamSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import useTailoneTheme from './hooks/useTailoneTheme.js';

function App() {
  useTailoneTheme();

  return (
    <>
      <Preloader />
      <Header />
      <main id="content">
        <HeroSection />
        <ServicesSection />
        <TechstackSection />
        <PortfolioSection />
        <ClientsSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;
