import { IMAGES } from '../images.js';
import siNight from '../assets/system_integrator_night mode.webp';
import siLight from '../assets/system_integrator_light mode.webp';
import msNight from "../assets/it managed service night mode'.webp";
import msLight from '../assets/it managed service light mode.webp';

export default function Services() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const siDarkImage = IMAGES.layanan.systemIntegrator || siNight;
  const siLightImage = IMAGES.layanan.systemIntegrator || siLight;
  const msDarkImage = IMAGES.layanan.managedServices || msNight;
  const msLightImage = IMAGES.layanan.managedServices || msLight;

  return (
    <section id="layanan">
      <div className="wrap">
        <div className="sec-t">
          Layanan Kami
        </div>
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected="true">
            System Integrator
          </button>
          <button role="tab" aria-selected="false">
            IT Managed Services
          </button>
        </div>
        <div className="panel on">
          <div className="ph has-img service-art">
            <img
              className="slot-img"
              data-theme-art
              data-dark-src={siDarkImage}
              data-light-src={siLightImage}
              src={isLight ? siLightImage : siDarkImage}
              alt="System Integrator"
            />
          </div>
          <div>
            <h3>
              System Integrator
            </h3>
            <p className="desc">
              {"Perancangan dan penerapan "}
              <mark>
                infrastruktur jaringan, server, dan keamanan terintegrasi
              </mark>
              {" mulai dari asesmen hingga siap digunakan."}
            </p>
            <div className="icons" data-set="si" />
            <p className="hint">
              Arahkan kursor atau ketuk ikon untuk melihat namanya.
            </p>
            <div className="pb">
              <a className="pill p" href="#layanan/system-integrator">
                Pelajari Layanan
              </a>
              <a className="pill" href="#cta">
                Hubungi kami
              </a>
            </div>
          </div>
        </div>
        <div className="panel">
          <div className="ph has-img service-art">
            <img
              className="slot-img"
              data-theme-art
              data-dark-src={msDarkImage}
              data-light-src={msLightImage}
              src={isLight ? msLightImage : msDarkImage}
              alt="IT Managed Services"
            />
          </div>
          <div>
            <h3>
              IT Managed Services
            </h3>
            <p className="desc">
              {"Pengelolaan "}
              <mark>
                TI harian
              </mark>
              {" oleh tim kami agar tim Anda bisa fokus pada "}
              <mark>
                bisnis inti
              </mark>
              .
            </p>
            <div className="icons" data-set="ms" />
            <p className="hint">
              Arahkan kursor atau ketuk ikon untuk melihat namanya.
            </p>
            <div className="pb">
              <a className="pill p" href="#layanan/it-managed-services">
                Pelajari Layanan
              </a>
              <a className="pill" href="#cta">
                Hubungi kami
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
