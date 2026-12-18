import { ArrowRight, Check } from "lucide-react";
import { Blob, type BlobColor, type BlobShape } from "./Blob";
import { EdgeDeco } from "./EdgeDeco";

const items: {
  tag: string;
  color: string;
  title: string;
  desc: string;
  list: string[];
  blob: { shape: BlobShape; color: BlobColor };
}[] = [
  {
    tag: "Design",
    color: "lilac",
    title: "UI/UX Design",
    desc: "Riset ringan, wireframe, sampai prototipe yang bisa diklik dan diuji ke pengguna.",
    list: ["Wireframe → high-fidelity", "Design system & komponen", "Aksesibel sejak awal (WCAG)"],
    blob: { shape: "nuage", color: "purple" },
  },
  {
    tag: "Frontend",
    color: "green",
    title: "Frontend Engineering",
    desc: "Antarmuka React yang cepat, responsif, dan enak dipakai di semua ukuran layar.",
    list: ["React 19 + TypeScript", "Tailwind CSS & animasi", "Responsif + skor performa"],
    blob: { shape: "galet", color: "teal" },
  },
  {
    tag: "Fullstack & AI",
    color: "blue",
    title: "Fullstack & AI",
    desc: "Dari database dan API sampai model ML yang benar-benar jalan di produk.",
    list: ["Next.js, Postgres, Supabase", "Python & scikit-learn", "Deploy ke Vercel/Netlify"],
    blob: { shape: "squircle", color: "blue" },
  },
];

export function Capabilities() {
  return (
    <section className="sec" id="capabilities" aria-labelledby="cap-title">
      <EdgeDeco variant="cap" />
      <div className="wrap">
        <header className="sechead sechead--center rv">
          <span className="eyebrow">Kemampuan</span>
          <h2 id="cap-title">
            Satu orang, <em>tiga peran.</em>
          </h2>
          <p className="lead">
            Desain dan kode bukan dua pekerjaan terpisah — jadi saya kerjakan dua-duanya.
          </p>
        </header>

        <div className="vps-grid">
          {items.map((c, i) => (
            <article
              key={c.tag}
              className={`vps-card vps-card--${c.color} rv`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="vps-card__top">
                <span className="tag">{c.tag}</span>
                <span className="vps-card__blob">
                  <Blob size={58} shape={c.blob.shape} color={c.blob.color} delay={i * 0.4} />
                </span>
              </div>
              <h3>{c.title}</h3>
              <p className="vps-card__desc">{c.desc}</p>
              <ul className="vps-card__list">
                {c.list.map((li) => (
                  <li key={li}>
                    <Check aria-hidden="true" />
                    {li}
                  </li>
                ))}
              </ul>
              <a className="btn btn--ink btn--md" href="#projects">
                Lihat karya <ArrowRight className="btn__arw" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
