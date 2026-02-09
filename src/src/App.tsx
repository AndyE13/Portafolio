import { Navigation } from '../components/Navigation';
import { HeroSection } from '../components/HeroSection';
import { Portfolio } from '../components/Portfolio';
import { About } from '../components/About';
import { Resume } from '../components/Resume';
import { Blog } from '../components/Blog';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      <Navigation />
      <main>
        <HeroSection />
        <Portfolio />
        <About />
        <Resume />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
