import Cursor from './components/Cursor';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Team from './components/Team';
import Services from './components/Services';
import Work from './components/Work';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative">
      {/* Grain overlay */}
      <div className="grain" />

      {/* Custom cursor */}
      <Cursor />
      <ScrollToTop />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <Marquee />
        <About />
        <Team />
        <Services />
        <Work />
        <Testimonials />
        <Process />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
