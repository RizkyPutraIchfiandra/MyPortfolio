import { ArrowRight, FileText } from "lucide-react";
import RotatingText from "@/components/effects/RotatingText";
import { PhotoCard } from "@/components/PhotoCard";
import { stats } from "@/data/portfolio";
import { Beam } from "./Beam";
import { Blob } from "./Blob";
import { EdgeDeco } from "./EdgeDeco";
import { MascotNetwork } from "./MascotNetwork";

export function Hero() {
  return (
    <section className="hero" id="top">
      <Beam />
      <EdgeDeco variant="hero" />
      <MascotNetwork variant="hero-left" />
      <MascotNetwork variant="hero-right" />

      <div className="hero__copy">
        <span className="avail">
          <span className="avail__new">OPEN</span>
          <span className="avail__lbl">Available for</span>
          <span className="avail__os">freelance &amp; full-time</span>
          <span className="avail__bar" />
          <span className="avail__os">Based in Indonesia</span>
        </span>

        <h1 className="hero__title">
          Hi,
          <Blob shape="nuage" color="orange" eyes="v" />
          Andra.
        </h1>

        <p className="hero__lead">
          I build <b>websites &amp; mobile apps</b> — from the first Figma sketch to React code that
          actually runs. Lately I&apos;ve been playing with AI models too.
        </p>

        <div className="hero__role">
          <span>Working as</span>
          <RotatingText
            texts={["Software Engineer", "Frontend Developer", "UI/UX Designer", "Tech Enthusiast"]}
            mainClassName="rot"
            splitLevelClassName="rot__line"
            staggerFrom="last"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-110%", opacity: 0 }}
            animatePresenceMode="popLayout"
            staggerDuration={0.025}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            rotationInterval={2200}
          />
        </div>

        <div className="hero__cta">
          <a className="btn btn--light btn--lg" href="#projects">
            View Work <ArrowRight className="btn__arw" />
          </a>
          <a
            className="btn btn--glass btn--lg"
            href="/CV-Rizky-Putra-Ichfiandra.pdf"
            target="_blank"
            rel="noreferrer"
          >
            <FileText /> Download CV
          </a>
        </div>
      </div>

      <PhotoCard />

      <div className="hstats">
        {stats.map((s) => (
          <div className="hstat" key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
