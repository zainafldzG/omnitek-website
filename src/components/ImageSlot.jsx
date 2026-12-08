// Kotak gambar: kalau src kosong, tampil sebagai placeholder asli.
export default function ImageSlot({ className, src, alt = '' }) {
  return (
    <div className={src ? `${className} has-img` : className}>
      {src && <img className="slot-img" src={src} alt={alt} />}
    </div>
  );
}
