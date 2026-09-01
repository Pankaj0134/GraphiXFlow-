import Cursor from './components/Cursor';
import IrisIntro from './components/IrisIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Work from './components/Work';
import Industries from './components/Industries';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Cursor />
      <IrisIntro />
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Work />
      <Industries />
      <Process />
      <Contact />
      <Footer />
    </>
  );
}
