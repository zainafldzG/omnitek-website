import { IMAGES } from '../images.js';
import aboutDark from '../assets/tentang kami dark mode.webp';
import aboutLight from '../assets/tentang kami light mode.webp';

export default function About() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const darkImage = IMAGES.tentang || aboutDark;
  const lightImage = IMAGES.tentang || aboutLight;

  return (
    <section className="about" id="tentang">
      <div className="wrap">
        <div className="lbl">
          Tentang Kami
        </div>
        <div className="ph has-img">
          <img
            className="slot-img"
            data-theme-art
            data-dark-src={darkImage}
            data-light-src={lightImage}
            src={isLight ? lightImage : darkImage}
            alt="Tentang OMNITEK"
          />
        </div>
        <div>
          <h2>
            <span className="grad">
              Satu mitra.
            </span>
            {" Dari infrastruktur hingga operasional."}
          </h2>
          <p>
            {"PT Omni Teknologi Persada (OMNITEK) adalah perusahaan Teknologi Informasi dan Komunikasi (TIK) yang menyediakan "}
            <mark>
              solusi teknologi menyeluruh
            </mark>
            {" untuk membantu organisasi membangun lingkungan digital yang "}
            <mark>
              andal, aman, mudah dikembangkan, dan berkelanjutan
            </mark>
            .
          </p>
          <div className="btns ab-row">
            <a className="pill p ab-main" href="#profil">
              <span>
                Kenali kami
              </span>
              <i className="ab-ar" aria-hidden="true">
                →
              </i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
