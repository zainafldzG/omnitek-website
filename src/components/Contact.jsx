export default function Contact() {
  return (
    <section id="kontak" className="contact">
      <div className="wrap cg">
        <div>
          <p className="ct-eb">
            Mulai Percakapan
          </p>
          <h2>
            Mari bangun
            <br />
            langkah berikutnya.
          </h2>
          <p className="ct-sub">
            Ceritakan kebutuhan organisasi Anda.
          </p>
          <div className="ci">
            <div className="cit">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <div>
                <h4>
                  Alamat kantor
                </h4>
                <p>
                  Jl. Taman Pinang Indah No. D4/23, Banjarbendo, Sidoarjo, Jawa Timur, Indonesia
                </p>
              </div>
            </div>
            <div className="cit">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
              </svg>
              <div>
                <h4>
                  Telepon
                </h4>
                <p>
                  <a href="tel:+623130006789">
                    +62 31 3000 6789
                  </a>
                  <br />
                  <a href="tel:+62816244448">
                    +62 816 244 448
                  </a>
                </p>
              </div>
            </div>
            <div className="cit">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <div>
                <h4>
                  Email
                </h4>
                <p>
                  <a href="mailto:sales@omnitek.id">
                    sales@omnitek.id
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="mapc">
          <a className="mapbtn" href="https://maps.app.goo.gl/EGnBMTv7ZZfpsMwB6" target="_blank" rel="noopener noreferrer">
            Buka di Maps
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
            </svg>
          </a>
          <iframe
            className="map-frame"
            title="Peta lokasi kantor OMNITEK"
            src="https://maps.google.com/maps?q=-7.4539482,112.7063318&z=17&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
