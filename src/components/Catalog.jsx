export default function Catalog() {
  return (
    <main id="catalog">
      <section className="chead">
        <div className="wrap">
          <a className="back" href="#">
            ← Kembali ke beranda
          </a>
          <h1>
            E-Katalog Produk
          </h1>
          <p className="ch-sub">
            Produk principal, spesifikasi teknis, dan datasheet dalam satu katalog.
          </p>
        </div>
      </section>
      <section className="cbody">
        <div className="wrap cl">
          <button className="fbtn" type="button" aria-expanded="false" aria-controls="side">
            Filter
          </button>
          <aside className="side" id="side">
            <div className="side-in">
              <div className="fgrp">
                <h2 className="fh">
                  Kategori
                </h2>
                <div className="rail" id="rail">
                  <i className="rl-ind" />
                </div>
              </div>
              <div className="fgrp">
                <h2 className="fh">
                  Principal
                </h2>
                <div id="prin" />
              </div>
              <button className="reset" type="button" hidden>
                Reset filter
              </button>
            </div>
          </aside>
          <div className="res">
            <label className="srch">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <input id="q" type="search" placeholder="Cari produk atau model" aria-label="Cari produk atau model" />
            </label>
            <div className="tbar">
              <p className="cnt">
                {"Menampilkan "}
                <b id="shown">
                  0
                </b>
                {" dari "}
                <b id="tot">
                  0
                </b>
                {" produk"}
              </p>
              <label className="sort">
                <span>
                  Urutkan
                </span>
                <select id="sort">
                  <option value="def">
                    Terbaru
                  </option>
                  <option value="az">
                    Nama (A–Z)
                  </option>
                  <option value="prin">
                    Principal
                  </option>
                </select>
              </label>
            </div>
            <div className="pgrid" id="pg" />
            <p className="empty" hidden>
              <b>
                Produk tidak ditemukan.
              </b>
              {" "}
              <span>
                Coba kata kunci lain atau ubah filter.
              </span>
            </p>
            <div className="more" hidden>
              <button className="pill" id="lm" type="button">
                Muat lebih banyak
              </button>
            </div>
            <div className="cstrip">
              <div>
                <h3>
                  Tidak menemukan yang Anda cari?
                </h3>
                <p>
                  Tim kami siap membantu menyusun solusi yang sesuai kebutuhan Anda.
                </p>
              </div>
              <a className="pill p" href="#cta">
                Hubungi tim kami
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
