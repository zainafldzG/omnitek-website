export default function Footer() {
  return (
    <footer>
      <div className="wrap fgrid">
        <div className="fb">
          <a className="logo" href="#">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9z" />
              <path d="M4 6.5l8 4.5 8-4.5M12 11v9" />
            </svg>
            OMNITEK
          </a>
          <p>
            Satukan infrastruktur TI, kendalikan operasional dalam satu kemitraan.
          </p>
        </div>
        <div className="fnav" role="navigation" aria-label="Navigasi footer">
          <h4>
            Navigasi
          </h4>
          <a href="#">
            Beranda
          </a>
          <a href="#layanan">
            Solusi
          </a>
          <a href="#produk">
            Product
          </a>
          <a href="#tentang">
            Tentang Kami
          </a>
          <a href="#blog">
            Blog
          </a>
          <a href="#kontak">
            Kontak
          </a>
        </div>
        <div className="fnav" role="navigation" aria-label="Layanan">
          <h4>
            Layanan
          </h4>
          <a href="#layanan">
            System Integrator
          </a>
          <a href="#layanan">
            IT Managed Services
          </a>
          <a href="#cta">
            Konsultasi Proyek
          </a>
        </div>
      </div>
      <div className="wm" aria-hidden="true">
        <span>
          OMNITEK
        </span>
      </div>
      <div className="wrap fcopy">
        © 2026 PT Omni Teknologi Persada. Semua hak dilindungi.
      </div>
    </footer>
  );
}
