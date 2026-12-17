import type { CSSProperties } from "react";
import { Code2, Hand, Lightbulb, PenTool, Rocket } from "lucide-react";
import { Blob, type BlobColor, type BlobShape } from "./Blob";

const steps: {
  no: string;
  title: string;
  desc: string;
  color: string;
  Icon: typeof Lightbulb;
  blob: { shape: BlobShape; color: BlobColor };
}[] = [
  {
    no: "01",
    title: "Ide",
    desc: "Ngobrol santai soal masalah, tujuan, dan siapa yang bakal pakai produknya.",
    color: "var(--amber)",
    Icon: Lightbulb,
    blob: { shape: "nuage", color: "orange" },
  },
  {
    no: "02",
    title: "Desain",
    desc: "Wireframe cepat sampai prototipe Figma yang bisa diklik dan diuji.",
    color: "var(--lilac)",
    Icon: PenTool,
    blob: { shape: "galet", color: "purple" },
  },
  {
    no: "03",
    title: "Kode",
    desc: "React, TypeScript, dan API yang rapi — diuji di perangkat nyata.",
    color: "var(--mint)",
    Icon: Code2,
    blob: { shape: "squircle", color: "teal" },
  },
  {
    no: "04",
    title: "Rilis",
    desc: "Deploy, ukur, dan perbaiki. Produk jalan, bukan cuma tampil di portofolio.",
    color: "var(--blue)",
    Icon: Rocket,
    blob: { shape: "carre", color: "blue" },
  },
];

export function FlowSection() {
  return (
    <section className="net" id="flow" aria-labelledby="flow-title">
      <div className="peek peek--left" aria-hidden="true">
        <span className="peek__bot">
          <Blob size={92} shape="nuage" color="purple" delay={0.2} />
          <Hand className="peek__hand" />
        </span>
        <span className="peek__bubble">Halo!</span>
      </div>
      <div className="peek peek--right" aria-hidden="true">
        <span className="peek__bubble">Hai!</span>
        <span className="peek__bot">
          <Blob size={84} shape="galet" color="teal" delay={0.5} />
          <Hand className="peek__hand peek__hand--left" />
        </span>
      </div>
      <div className="wrap">
        <header className="net__head rv">
          <span className="eyebrow">Cara kerja</span>
          <h2 className="net__title" id="flow-title">
            Dari ide ke produk.
          </h2>
          <p className="lead">
            Satu alur yang sama untuk setiap proyek: pahami dulu, rancang, bangun, lalu rilis. Tanpa
            kejutan di tengah jalan.
          </p>
        </header>

        <div className="flow">
          {steps.map((s, i) => (
            <article
              key={s.no}
              className="fnode rv"
              style={
                {
                  "--acc": s.color,
                  "--nd": `${i * 0.6}s`,
                  transitionDelay: `${i * 0.08}s`,
                } as CSSProperties
              }
            >
              <div className="fnode__top">
                <span className="fnode__ic">
                  <s.Icon aria-hidden="true" />
                </span>
                <span className="fnode__no">{s.no}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <Blob size={28} shape={s.blob.shape} color={s.blob.color} delay={i * 0.4} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
