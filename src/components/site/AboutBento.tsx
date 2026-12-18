import type { CSSProperties } from "react";
import { skills } from "@/data/portfolio";
import { EdgeDeco } from "./EdgeDeco";
import { MascotNetwork } from "./MascotNetwork";

const focus = [
  { tag: "building", text: "KARM — SaaS" },
  { tag: "building", text: "SyncTrack — SaaS" },
  { tag: "research", text: "ABSA on Informal Indonesian · mBERT" },
  { tag: "studying", text: "Computer Science · Software Engineering" },
];

export function AboutBento() {
  return (
    <section className="sec" id="about" aria-labelledby="about-title">
      <EdgeDeco variant="about" />
      <MascotNetwork variant="about" />
      <div className="wrap">
        <header className="sechead rv">
          <span className="eyebrow">Tentang saya</span>
          <h2 id="about-title">
            Kenalan <em>dulu.</em>
          </h2>
          <p className="lead">
            Mahasiswa Ilmu Komputer yang suka desain, ngoding, dan proyek yang beneran dipakai.
          </p>
        </header>

        <div className="fgrid">
          <article className="fcard fcard--bio rv">
            <div className="bio__photo">
              <img src="/projects/anim.jpeg" alt="Rizky Putra Ichfiandra" loading="lazy" />
            </div>
            <div className="bio__body">
              <h3>Halo, aku Andra.</h3>
              <p>
                Nama lengkapku <b>Rizky Putra Ichfiandra</b>, tapi cukup panggil Andra. Sekarang
                kuliah di Ilmu Komputer, jalur Software Engineering, sambil mengerjakan beberapa
                proyek web dan mobile sendiri.
              </p>
              <p>
                Aku lebih suka mengerjakan produk dari awal sampai rilis: ngobrolin kebutuhannya,
                bikin desain di Figma, lalu ngoding frontend dan backend-nya. Soal tampilan, aku
                cukup detail — kadang sampai urusan jarak dan kecepatan animasi.
              </p>
              <span className="bio__sig">— Cileungsi, Indonesia · GMT+7</span>
            </div>
          </article>

          <article className="fcard fcard--focus rv" style={{ transitionDelay: "0.08s" }}>
            <div className="fcard__txt">
              <h3>Current focus</h3>
              <p>Yang lagi saya kerjakan minggu ini.</p>
            </div>
            <ul className="focus__list">
              {focus.map((f) => (
                <li className="focus__row" key={f.text}>
                  <span>{f.tag}</span>
                  <b>{f.text}</b>
                </li>
              ))}
            </ul>
          </article>

          <article className="fcard fcard--skills rv" style={{ transitionDelay: "0.12s" }}>
            <div className="fcard__txt">
              <div>
                <h3>Tech stack</h3>
                <p>Alat yang saya pakai sehari-hari.</p>
              </div>
              <span className="eyebrow">{skills.length} tools</span>
            </div>
            <div className="skills__grid">
              {skills.map(({ Icon, label, color }) => (
                <div className="skill" key={label} style={{ "--brand": color } as CSSProperties}>
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
