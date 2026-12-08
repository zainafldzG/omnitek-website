import { IMAGES } from '../images.js';
import ImageSlot from './ImageSlot.jsx';

export default function Blog() {
  return (
    <section id="blog">
      <div className="wrap">
        <div className="sec-t">
          Blog
        </div>
        <div className="blog">
          <article className="ph big">
            <ImageSlot className="th" src={IMAGES.blog['keamanan-jaringan']} />
            <div className="bt">
              <span className="tag">
                Keamanan
              </span>
              <h3>
                <a href="#artikel/keamanan-jaringan">
                  Checklist keamanan jaringan untuk perusahaan yang sedang berkembang
                </a>
              </h3>
              <p>
                Langkah praktis memperkuat pertahanan tanpa memperlambat operasional tim.
              </p>
              <div className="meta">
                26 Nov 2026 · 6 menit baca
              </div>
              <a className="rm pill p" href="#artikel/keamanan-jaringan">
                Baca selengkapnya →
              </a>
            </div>
          </article>
          <article className="ph">
            <ImageSlot className="th" src={IMAGES.blog['migrasi-cloud']} />
            <span className="tag">
              Cloud
            </span>
            <h3>
              <a href="#artikel/migrasi-cloud">
                Kapan waktu yang tepat bermigrasi ke cloud?
              </a>
            </h3>
            <div className="meta">
              20 Nov 2026 · 5 menit baca
            </div>
          </article>
          <article className="ph">
            <ImageSlot className="th" src={IMAGES.blog['helpdesk-terkelola']} />
            <span className="tag">
              Managed Services
            </span>
            <h3>
              <a href="#artikel/helpdesk-terkelola">
                Helpdesk terkelola: apa yang berubah bagi tim TI Anda
              </a>
            </h3>
            <div className="meta">
              12 Nov 2026 · 4 menit baca
            </div>
          </article>
          <article className="ph">
            <ImageSlot className="th" src={IMAGES.blog['arsitektur-jaringan']} />
            <span className="tag">
              Jaringan
            </span>
            <h3>
              <a href="#artikel/arsitektur-jaringan">
                Membangun arsitektur jaringan yang siap tumbuh
              </a>
            </h3>
            <div className="meta">
              5 Nov 2026 · 7 menit baca
            </div>
          </article>
        </div>
        <div className="more">
          <a className="pill" href="#artikel">
            Lihat semua artikel
          </a>
        </div>
      </div>
    </section>
  );
}
