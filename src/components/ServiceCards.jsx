export default function ServiceCards() {
  return (
    <section className="svc wrap" style={{ paddingTop: "8px", paddingBottom: "40px" }}>
      <div className="sc d" tabIndex="0">
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" />
          <circle cx="19" cy="19" r="2" />
          <path d="M12 7v5M5 17v-5h14v5" />
        </svg>
        <h3>
          System Integrator
        </h3>
        <p>
          Jaringan, Server, dan Sistem Keamanan
        </p>
      </div>
      <a className="sc n" href="#layanan">
        <span className="ar" aria-hidden="true">
          →
        </span>
        <svg viewBox="0 0 24 24">
          <path d="M7 18a4 4 0 010-8 5 5 0 019.6-1A4 4 0 0117 18z" />
        </svg>
        <h3>
          OMNINET
        </h3>
        <p>
          Layanan Digital oleh OMNITEK
        </p>
      </a>
      <div className="sc d" tabIndex="0">
        <svg viewBox="0 0 24 24">
          <path d="M4 14v-2a8 8 0 0116 0v2M4 14h3v5H4zM17 14h3v5h-3z" />
        </svg>
        <h3>
          IT Managed Services
        </h3>
        <p>
          Helpdesk, Pemantauan, dan Manajemen Perangkat
        </p>
      </div>
    </section>
  );
}
