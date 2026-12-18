import { ArrowUpRight, ChevronDown } from "lucide-react";
import { EdgeDeco } from "./EdgeDeco";

const faqs = [
  {
    q: "Bagaimana cara mulai kerja sama?",
    a: (
      <>
        Kirim pesan lewat form di bawah atau email langsung ke{" "}
        <a href="mailto:putrarizky0206@gmail.com">putrarizky0206@gmail.com</a>. Ceritakan idenya
        singkat — masalah yang mau diselesaikan, target waktu, dan kalau ada, referensi yang kamu
        suka. Biasanya saya balas dalam 24 jam dengan pertanyaan awal, estimasi timeline, dan
        kisaran biaya.
      </>
    ),
  },
  {
    q: "Stack apa yang biasa kamu pakai?",
    a: "React + TypeScript + Tailwind untuk frontend, Next.js dengan Supabase atau PostgreSQL untuk backend, Figma untuk desain, dan Python/scikit-learn kalau butuh model ML. Saya juga nyaman merawat kode lama yang belum pakai stack ini.",
  },
  {
    q: "Berapa lama satu proyek biasanya?",
    a: "Landing page atau portfolio sekitar 1–2 minggu. Web app dengan auth dan database sekitar 3–6 minggu. Proyek riset atau AI butuh waktu lebih karena ada tahap eksperimen model. Timeline pasti selalu disepakati sebelum mulai.",
  },
  {
    q: "Bisa kerja remote atau freelance?",
    a: "Bisa. Saya berbasis di Cileungsi, Indonesia (GMT+7) dan bekerja remote untuk klien individu maupun tim. Komunikasi lewat email dan chat, dengan update progres rutin dan akses ke repo sejak hari pertama.",
  },
  {
    q: "Apakah menerima proyek kecil atau perbaikan UI?",
    a: "Terima. Mulai dari audit UI, memperbaiki responsif di mobile, sampai redesign satu halaman. Kalau butuh sekadar konsultasi atau review desain, kirim saja pertanyaannya — gratis untuk obrolan awal.",
  },
];

export function Faq() {
  return (
    <section className="sec" id="faq" aria-labelledby="faq-title">
      <EdgeDeco variant="faq" />
      <div className="wrap">
        <div className="faq__grid">
          <div className="faq__side rv">
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title" className="net__title" style={{ textAlign: "left", marginTop: 14 }}>
              Pertanyaan yang{" "}
              <em style={{ fontStyle: "normal", color: "var(--mut)" }}>sering ditanyakan.</em>
            </h2>
            <p className="lead">
              Masih ada yang belum terjawab? Kirim pertanyaan langsung lewat email atau form kontak.
            </p>
            <a className="faq__ask" href="#contact">
              Tanya lewat form <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="qa rv">
            {faqs.map((f) => (
              <details className="qa__item" key={f.q}>
                <summary>
                  {f.q}
                  <ChevronDown aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
