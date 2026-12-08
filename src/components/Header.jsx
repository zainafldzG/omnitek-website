export default function Header() {
  return (
    <header>
      <div className="bar">
        <a className="logo" href="#">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9z" />
            <path d="M4 6.5l8 4.5 8-4.5M12 11v9" />
          </svg>
          OMNITEK
        </a>
        <nav>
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
        </nav>
        <div className="rt">
          <div className="lang" role="group" aria-label="Bahasa">
            <button data-l="id" aria-pressed="true">
              ID
            </button>
            <button data-l="en" aria-pressed="false">
              ENG
            </button>
          </div>
          <button className="thm" aria-label="Ganti ke mode terang" aria-pressed="false">
            <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" />
            </svg>
          </button>
          <a className="pill p" href="#cta">
            Konsultasi
          </a>
          <button className="burger" aria-label="Buka menu" aria-expanded="false" aria-controls="mmenu">
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="mmenu" id="mmenu" aria-hidden="true">
        <div className="mm-in">
          <div>
            <a href="#" style={{ "--i": "0" }}>
              Beranda
            </a>
            <a href="#layanan" style={{ "--i": "1" }}>
              Solusi
            </a>
            <a href="#produk" style={{ "--i": "2" }}>
              Product
            </a>
            <a href="#tentang" style={{ "--i": "3" }}>
              Tentang Kami
            </a>
            <a href="#blog" style={{ "--i": "4" }}>
              Blog
            </a>
            <a className="pill p" href="#cta" style={{ "--i": "5" }}>
              Konsultasi
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
