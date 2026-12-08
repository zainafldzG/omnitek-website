export default function NewProducts() {
  return (
    <section id="produk">
      <div className="wrap">
        <div className="sec-t" style={{ fontSize: "34px", fontWeight: "800" }}>
          Produk Terbaru
        </div>
        <div className="pgrid" id="newpg" />
        <div className="more">
          <a className="pill" href="#katalog" style={{ fontSize: "18px", padding: "12px 40px" }}>
            Produk lainnya
          </a>
        </div>
      </div>
    </section>
  );
}
