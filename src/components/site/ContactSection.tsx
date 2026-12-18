import type { CSSProperties } from "react";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { EdgeDeco } from "./EdgeDeco";

const cards = [
  {
    label: "Email",
    value: "putrarizky0206@gmail.com",
    href: "mailto:putrarizky0206@gmail.com",
    Icon: Mail,
    color: "var(--lilac)",
    ext: false,
  },
  {
    label: "GitHub",
    value: "@RizkyPutraIchfiandra",
    href: "https://github.com/RizkyPutraIchfiandra",
    Icon: Github,
    color: "var(--green)",
    ext: true,
  },
  {
    label: "LinkedIn",
    value: "/in/ichfiandra",
    href: "https://www.linkedin.com/in/ichfiandra/",
    Icon: Linkedin,
    color: "var(--blue)",
    ext: true,
  },
  {
    label: "CV",
    value: "Rizky Putra Ichfiandra.pdf",
    href: "/CV-Rizky-Putra-Ichfiandra.pdf",
    Icon: FileText,
    color: "var(--amber)",
    ext: true,
  },
];

export function ContactSection() {
  return (
    <section className="sec" id="contact" aria-labelledby="contact-title">
      <EdgeDeco variant="contact" />
      <div className="wrap">
        <header className="sechead rv">
          <span className="eyebrow">Kontak</span>
          <h2 id="contact-title">
            Punya ide? <em>Mari bicara.</em>
          </h2>
          <p className="lead">
            Kirim pesan lewat form, atau langsung pakai salah satu tautan di samping.
          </p>
        </header>

        <div className="contact__grid">
          <ContactForm />

          <div className="contact__side">
            {cards.map((c, i) => (
              <a
                key={c.label}
                className="ccard rv"
                href={c.href}
                target={c.ext ? "_blank" : undefined}
                rel={c.ext ? "noreferrer" : undefined}
                style={{ "--acc": c.color, transitionDelay: `${i * 0.05}s` } as CSSProperties}
              >
                <span className="ccard__ic">
                  <c.Icon aria-hidden="true" />
                </span>
                <span className="ccard__txt">
                  <span>{c.label}</span>
                  <b>{c.value}</b>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}

            <div className="mapcard rv">
              <iframe
                title="Andra's location — Harvest City Cileungsi, Indonesia"
                src="https://www.google.com/maps?q=Harvest+City+Cileungsi+Sweet+Hortensia&z=15&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="mapcard__badge">
                <MapPin aria-hidden="true" /> Cileungsi, Indonesia · GMT+7
              </span>
              <a
                className="mapcard__open"
                href="https://www.google.com/maps/search/?api=1&query=Harvest+City+Cileungsi+Sweet+Hortensia"
                target="_blank"
                rel="noreferrer"
              >
                Open in Maps <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
