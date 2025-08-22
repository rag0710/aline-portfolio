import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Approach from './components/Approach';
import Projects from './components/Projects';
import About from './components/About';
import Marquee from './components/Marquee';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#0b0e14] text-white">
      <Navbar />
      <Hero />
      <Approach />
      <Projects />
      <About />
      <Marquee />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

