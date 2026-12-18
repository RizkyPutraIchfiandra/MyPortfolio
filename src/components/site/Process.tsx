import { useEffect, useRef, useState } from "react";
import { ArrowRight, Code2, PenTool, Rocket, Search } from "lucide-react";
import { EdgeDeco } from "./EdgeDeco";

const steps = [
  {
    no: "01",
    tag: "Discovery",
    title: "Pahami masalahnya dulu.",
    desc: "Kita bongkar tujuan, pengguna, dan batasan proyek. Hasilnya: ruang lingkup jelas dan prioritas yang masuk akal.",
    color: "lilac",
    Icon: Search,
  },
  {
    no: "02",
    tag: "Design",
    title: "Rancang yang terasa benar.",
    desc: "Wireframe cepat naik jadi UI beresolusi tinggi di Figma, lengkap dengan state, komponen, dan alur utama.",
    color: "green",
    Icon: PenTool,
  },
  {
    no: "03",
    tag: "Build",
    title: "Bangun dengan rapi.",
    desc: "Kode modular, tipe aman, dan animasi secukupnya. Saya kabari progresnya, bukan diam sampai deadline.",
    color: "amber",
    Icon: Code2,
  },
  {
    no: "04",
    tag: "Ship",
    title: "Rilis, ukur, perbaiki.",
    desc: "Deploy, uji di perangkat nyata, dan poles detail terakhir. Setelah rilis, saya tetap bantu perbaikan awal.",
    color: "blue",
    Icon: Rocket,
  },
];

export function Process() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = listRef.current?.querySelectorAll<HTMLElement>(".tcard");
      if (!cards?.length) return;
      const line = window.innerHeight * 0.45;
      let idx = 0;
      cards.forEach((c, i) => {
        if (c.getBoundingClientRect().top <= line) idx = i;
      });
      setActive(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="teams" id="process" aria-labelledby="process-title">
      <EdgeDeco variant="process" />
      <div className="wrap teams__grid">
        <header className="teams__side rv">
          <span className="eyebrow">Proses kerja</span>
          <h2
            id="process-title"
            className="net__title"
            style={{ textAlign: "left", marginTop: 14 }}
          >
            Empat langkah,{" "}
            <em style={{ fontStyle: "normal", color: "var(--mut)" }}>tanpa drama.</em>
          </h2>
          <p className="teams__claim">
            Dari obrolan pertama sampai produk jalan di tangan pengguna.
          </p>
          <p className="teams__desc">
            Transparan di tiap tahap: kamu tahu apa yang sedang dikerjakan, kenapa dikerjakan, dan
            kapan selesai.
          </p>
          <div className="teams__cta">
            <a className="btn btn--light btn--md" href="#contact">
              Start a project <ArrowRight className="btn__arw" />
            </a>
            <a className="btn btn--glass btn--md" href="#projects">
              See work
            </a>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li
                key={s.no}
                className={i === active ? "is-on" : ""}
                aria-current={i === active ? "step" : undefined}
              >
                <span>{s.no}</span>
                {s.title}
              </li>
            ))}
          </ol>
        </header>

        <div className="tcards" ref={listRef}>
          {steps.map((s, i) => (
            <article
              key={s.no}
              className={`tcard tcard--${s.color} ${i === active ? "is-on" : ""}`}
            >
              <div className="tcard__top">
                <span className="tag">{s.tag}</span>
                <span className="tcard__no">{`${s.no} / 04`}</span>
              </div>
              <s.Icon className="tcard__ic" aria-hidden="true" />
              <div className="tcard__txt">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
