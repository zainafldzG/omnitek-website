import { IMAGES } from '../images.js';

const PARTNERS = Object.entries(IMAGES.logoPartner);

export default function Trust() {
  return (
    <section className="trust">
      <div className="wrap">
        <small>
          {"Dipercaya oleh Perusahaan Terkemuka & Didukung Mitra Teknologi Global"}
        </small>
      </div>
      <div className="mq">
        <div>
          {[...IMAGES.logoKlien, ...IMAGES.logoKlien].map((src, i) => {
            const no = String((i % IMAGES.logoKlien.length) + 1).padStart(2, '0');
            return (
              <span className={`lg${src ? ' has-logo' : ''}`} key={i}>
                {src ? <img className="logo-img" src={src} alt={`Klien ${no}`} /> : `LOGO KLIEN ${no}`}
              </span>
            );
          })}
        </div>
      </div>
      <div className="mq r">
        <div>
          {[...PARTNERS, ...PARTNERS].map(([name, src], i) => (
            <span className={src ? 'partner-logo' : ''} key={i}>
              {src ? <img className="logo-img" src={src} alt={name} /> : name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
