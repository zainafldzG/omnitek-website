import { IMAGES } from '../images.js';
import heroDark from '../assets/hero dark mode.webp';
import heroLight from '../assets/hero light mode.webp';

export default function Hero() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const darkImage = IMAGES.hero || heroDark;
  const lightImage = IMAGES.hero || heroLight;

  return (
    <section className="hero">
      <i className="orb l" aria-hidden="true" />
      <i className="orb r" aria-hidden="true" />
      <div className="hg">
        <div>
          <div className="eb">
            {"System Integrator & IT Managed Services"}
          </div>
          <h1>
            <span className="ln">
              <span>
                Satukan Infrastruktur TI
              </span>
            </span>
            <span className="ln">
              <span className="grad">
                Kendalikan Operasional
              </span>
            </span>
            <span className="ln">
              <span className="grad">
                dalam Satu Kemitraan
              </span>
            </span>
          </h1>
          <p>
            Solusi menyeluruh untuk integrasi jaringan, server, dan keamanan siber yang dikelola secara profesional dalam satu kemitraan.
          </p>
          <div className="btns">
            <a className="pill" href="#layanan">
              Jelajahi Layanan
            </a>
            <a className="pill" href="#cta">
              Diskusi Kebutuhan
            </a>
          </div>
        </div>
        <div className="ph vis has-img">
          <img
            className="slot-img"
            data-theme-art
            data-dark-src={darkImage}
            data-light-src={lightImage}
            src={isLight ? lightImage : darkImage}
            alt="Ilustrasi OMNITEK"
          />
        </div>
      </div>
    </section>
  );
}
