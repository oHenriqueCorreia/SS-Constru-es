import { useScrollReveal } from './utils/useScrollReveal';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Hero from './sections/Hero';
import Credibility from './sections/Credibility';
import AboutUs from './sections/AboutUs';
import Services from './sections/Services';
import WorksTypes from './sections/WorksTypes';
import Equipment from './sections/Equipment';
import Portfolio from './sections/Portfolio';
import Differentials from './sections/Differentials';
import WorkProcess from './sections/WorkProcess';
import Contact from './sections/Contact';

function App() {
  // Inicializa as animações de scroll
  useScrollReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Credibility />
        <AboutUs />
        <Services />
        <WorksTypes />
        <Equipment />
        <Portfolio />
        <Differentials />
        <WorkProcess />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
