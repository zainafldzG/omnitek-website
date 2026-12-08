import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Trust from './components/Trust.jsx';
import ServiceCards from './components/ServiceCards.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import HowWeWork from './components/HowWeWork.jsx';
import NewProducts from './components/NewProducts.jsx';
import Blog from './components/Blog.jsx';
import Cta from './components/Cta.jsx';
import Contact from './components/Contact.jsx';
import Catalog from './components/Catalog.jsx';
import DynamicViews from './components/DynamicViews.jsx';
import Footer from './components/Footer.jsx';
import { initSite } from './lib/initSite.js';

export default function App() {
  useEffect(() => {
    initSite();
  }, []);

  return (
    <>
      <Header />
      <main id="home">
        <Hero />
        <Trust />
        <ServiceCards />
        <About />
        <HowWeWork />
        <Services />
        <NewProducts />
        <Blog />
        <Cta />
        <Contact />
      </main>
      <Catalog />
      <DynamicViews />
      <Footer />
    </>
  );
}
