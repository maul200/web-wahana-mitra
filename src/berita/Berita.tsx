"use client";

import { useState } from "react";
import "./berita.css";
import { contohBerita, type ItemBerita } from "./data-contoh";

const tanggal = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
  });

function Foto({ src, alt }: { src: string | null; alt: string }) {
  return src ? <img src={src} alt={alt} /> : <span className="brt-kosong" role="img" aria-label={alt} />;
}

export default function Berita({ berita = contohBerita }: { berita?: ItemBerita[] }) {
  // Urutan: paling baru di indeks 0
  const daftar = [...berita].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const [posisi, setPosisi] = useState(0);
  const aktif = daftar[posisi];

  if (!aktif) return <main className="brt"><p>Belum ada berita.</p></main>;

  return (
    <main className="brt">
      <div className="brt-wadah">
        <article>
          <div className="brt-ticker">
            <div className="brt-label">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <path d="M8 8a5.7 5.7 0 0 0 0 8M16 8a5.7 5.7 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" />
              </svg>
              Live Updates
            </div>
            <div className="brt-kotak">
              <p className="brt-ticker-judul" aria-live="polite">{aktif.title}</p>
              <time dateTime={aktif.publishedAt}>{tanggal(aktif.publishedAt)}</time>
              <button type="button" aria-label="Berita sebelumnya (lebih baru)"
                disabled={posisi === 0} onClick={() => setPosisi(posisi - 1)}>‹</button>
              <button type="button" aria-label="Berita berikutnya (lebih lama)"
                disabled={posisi === daftar.length - 1} onClick={() => setPosisi(posisi + 1)}>›</button>
            </div>
          </div>

          <div className="brt-utama"><Foto src={aktif.coverImageUrl} alt={aktif.title} /></div>
          <h1>{aktif.title}</h1>
          {aktif.content.split("\n\n").map((paragraf, i) => <p key={i}>{paragraf}</p>)}
        </article>

        <aside>
          <h2>Trending</h2>
          <ul>
            {daftar.slice(0, 5).map((b, i) => (
              <li key={b.id}>
                <button type="button" aria-current={i === posisi}
                  onClick={() => { setPosisi(i); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                  <span className="brt-thumb"><Foto src={b.coverImageUrl} alt="" /></span>
                  <span>
                    <strong>{b.title}</strong>
                    <time dateTime={b.publishedAt}>◷ {tanggal(b.publishedAt)}</time>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
}