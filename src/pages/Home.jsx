import Hero from '../components/sections/Hero';
import Features from '../components/sections/Features';
import MenuPreview from '../components/sections/MenuPreview';
import About from '../components/sections/About';
import Reservation from '../components/sections/Reservation';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <MenuPreview />
      <About />
      <Reservation />
      <Contact />
    </>
  );
}
